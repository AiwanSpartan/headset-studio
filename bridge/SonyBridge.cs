// Native Bluetooth bridge for Windows: Bluetooth Classic (RFCOMM) and, when built with BLE defined, Bluetooth LE GATT.
// Compiled by the .NET Framework compiler that ships with Windows (scripts/build-bridge.mjs) or at runtime by
// Windows PowerShell (Add-Type), so it must stay C# 5 compatible. The GATT part needs the WinRT metadata and is only
// compiled in by build-bridge.mjs (/define:BLE); the PowerShell fallback answers BLECONNECT with an error instead.
//
// Talks line-based text over stdin/stdout. One link is open at a time, RFCOMM or BLE; TX, RX and CLOSE act on it.
//   in : LIST | CONNECT <12-hex-address> [uuid,uuid,...] | TX <hex bytes> | CLOSE | QUIT
//        BLECONNECT <12-hex-address> <service-uuid> <notify-uuid> <write-uuid> [utf8-name-as-hex]
//        TXNR <hex bytes>   (BLE only: write without response; TX writes with response)
//   out: READY | DEV <address> <utf8-name-as-hex> | LISTED | CONNECTED <address> <uuid>
//        RX <hex bytes> | CLOSED <reason> | ERR <message> | INFO <message>
//        BLE also reports INFO mtu <n> before CONNECTED, and RX carries one GATT notification per line.
using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using Microsoft.Win32;
#if BLE
using System.Runtime.InteropServices.WindowsRuntime;
using Windows.Foundation;
using Windows.Devices.Bluetooth;
using Windows.Devices.Bluetooth.Advertisement;
using Windows.Devices.Bluetooth.GenericAttributeProfile;
using Windows.Storage.Streams;
#endif

public class BthEndPoint : EndPoint
{
    public const int AF_BTH = 32;
    public ulong Address;
    public Guid Service;
    public int Port;

    public BthEndPoint(ulong address, Guid service, int port)
    {
        Address = address; Service = service; Port = port;
    }

    public override AddressFamily AddressFamily { get { return (AddressFamily)AF_BTH; } }

    // SOCKADDR_BTH (packed): ushort family, ulong btAddr, GUID serviceClassId, ulong port
    public override SocketAddress Serialize()
    {
        SocketAddress sa = new SocketAddress((AddressFamily)AF_BTH, 30);
        byte[] a = BitConverter.GetBytes(Address);
        for (int i = 0; i < 8; i++) sa[2 + i] = a[i];
        byte[] g = Service.ToByteArray();
        for (int i = 0; i < 16; i++) sa[10 + i] = g[i];
        byte[] p = BitConverter.GetBytes(Port);
        for (int i = 0; i < 4; i++) sa[26 + i] = p[i];
        return sa;
    }

    public override EndPoint Create(SocketAddress sa)
    {
        byte[] a = new byte[8];
        for (int i = 0; i < 8; i++) a[i] = sa[2 + i];
        byte[] g = new byte[16];
        for (int i = 0; i < 16; i++) g[i] = sa[10 + i];
        byte[] p = new byte[4];
        for (int i = 0; i < 4; i++) p[i] = sa[26 + i];
        return new BthEndPoint(BitConverter.ToUInt64(a, 0), new Guid(g), BitConverter.ToInt32(p, 0));
    }
}

public static class SonyBridge
{
    // V2 is used by the WH-1000XM5 / XM6 generation, V1 by older models.
    static readonly Guid[] SonyServices = new Guid[] {
        new Guid("956C7B26-D49A-4BA8-B03F-B17D393CB6E2"),
        new Guid("96CC203E-5068-46AD-B32D-E316F5E069BA")
    };

    static readonly object outLock = new object();
    static Socket sock;
    static Thread reader;

    static void Emit(string line)
    {
        lock (outLock) { Console.Out.WriteLine(line); Console.Out.Flush(); }
    }

    static string Hex(byte[] b, int n)
    {
        StringBuilder sb = new StringBuilder(n * 3);
        for (int i = 0; i < n; i++) { if (i > 0) sb.Append(' '); sb.Append(b[i].ToString("x2")); }
        return sb.ToString();
    }

    static byte[] ParseHex(string s)
    {
        string[] parts = s.Split(new char[] { ' ', ':', ',' }, StringSplitOptions.RemoveEmptyEntries);
        byte[] r = new byte[parts.Length];
        for (int i = 0; i < parts.Length; i++) r[i] = Convert.ToByte(parts[i], 16);
        return r;
    }

    static void List()
    {
        try
        {
            using (RegistryKey root = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\BTHPORT\Parameters\Devices"))
            {
                if (root != null)
                {
                    foreach (string addr in root.GetSubKeyNames())
                    {
                        using (RegistryKey k = root.OpenSubKey(addr))
                        {
                            if (k == null) continue;
                            byte[] raw = k.GetValue("Name") as byte[];
                            if (raw == null) continue;
                            int len = Array.IndexOf(raw, (byte)0);
                            if (len < 0) len = raw.Length;
                            Emit("DEV " + addr.ToLowerInvariant() + " " + Hex(raw, len).Replace(" ", ""));
                        }
                    }
                }
            }
        }
        catch (Exception e) { Emit("ERR list: " + e.Message); }
        Emit("LISTED");
    }

    static void Close(string reason)
    {
        bool had = false;
#if BLE
        if (BleClose()) had = true;
#endif
        Socket s = sock;
        sock = null;
        if (s != null)
        {
            try { s.Shutdown(SocketShutdown.Both); } catch { }
            try { s.Close(); } catch { }
            had = true;
        }
        if (had) Emit("CLOSED " + reason);
    }

    static void Connect(string arg)
    {
        Close("reconnect");
        string[] parts = arg.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string addrHex = parts[0];
        Guid[] services = SonyServices;
        if (parts.Length > 1)
        {
            string[] ids = parts[1].Split(',');
            services = new Guid[ids.Length];
            for (int i = 0; i < ids.Length; i++) services[i] = new Guid(ids[i]);
        }
        ulong addr = Convert.ToUInt64(addrHex.Replace(":", ""), 16);
        Exception last = null;
        bool busy = false;
        foreach (Guid svc in services)
        {
            Socket s = null;
            try
            {
                Emit("INFO trying service " + svc.ToString());
                s = new Socket((AddressFamily)BthEndPoint.AF_BTH, SocketType.Stream, (ProtocolType)3 /* BTHPROTO_RFCOMM */);
                s.Connect(new BthEndPoint(addr, svc, 0));
                sock = s;
                Emit("CONNECTED " + addrHex + " " + svc.ToString());
                reader = new Thread(ReadLoop);
                reader.IsBackground = true;
                reader.Start(s);
                return;
            }
            catch (Exception e)
            {
                last = e;
                SocketException se = e as SocketException;
                if (se != null && se.ErrorCode == 10048) busy = true;
                Emit("INFO service " + svc.ToString() + " failed: " + (se != null ? "WSA " + se.ErrorCode + " " : "") + e.Message);
                if (s != null) { try { s.Close(); } catch { } }
            }
        }
        if (busy) Emit("ERR connect: BUSY another app on this PC already has the control channel open");
        else Emit("ERR connect: " + (last != null ? last.Message : "unknown"));
    }

#if BLE
    // ------------------------------------------------------------------ Bluetooth LE (GATT)
    // One GATT link: a service with a characteristic to subscribe to (notify) and one to write. The UUIDs are
    // arguments, so any device that talks over a notify + write pair can use it (JBL's "Protocol4", for one).

    static BluetoothLEDevice bleDev;
    static GattSession bleSession;
    static GattDeviceService bleService;
    static GattCharacteristic bleNotifyChar;
    static GattCharacteristic bleWriteChar;
    static bool bleUp;
    static readonly object bleLock = new object();

    // Blocks on a WinRT async operation (this bridge handles one command at a time on its own thread). The
    // completed handler is used directly, so System.Runtime.WindowsRuntime.dll (and the Windows SDK) is not needed.
    static T Wait<T>(IAsyncOperation<T> op, int ms)
    {
        ManualResetEvent done = new ManualResetEvent(false);
        op.Completed = new AsyncOperationCompletedHandler<T>(delegate (IAsyncOperation<T> o, AsyncStatus st) { done.Set(); });
        if (!done.WaitOne(ms)) { try { op.Cancel(); } catch { } throw new TimeoutException("timed out after " + (ms / 1000) + " s"); }
        if (op.Status == AsyncStatus.Error) throw new InvalidOperationException("Windows error 0x" + op.ErrorCode.HResult.ToString("x"));
        if (op.Status == AsyncStatus.Canceled) throw new TimeoutException("cancelled");
        return op.GetResults();
    }

    static IBuffer ToBuffer(byte[] data)
    {
        DataWriter w = new DataWriter();
        w.WriteBytes(data);
        return w.DetachBuffer();
    }

    static byte[] FromBuffer(IBuffer b)
    {
        byte[] r = new byte[b.Length];
        DataReader.FromBuffer(b).ReadBytes(r);
        return r;
    }

    static byte[] ParseHexCompact(string s)
    {
        byte[] r = new byte[s.Length / 2];
        for (int i = 0; i < r.Length; i++) r[i] = Convert.ToByte(s.Substring(i * 2, 2), 16);
        return r;
    }

    // Looks for an advertising device with this address or name (a device Windows has no LE record of yet).
    static ulong ScanFor(ulong addr, string name, int ms)
    {
        ulong found = 0;
        ManualResetEvent hit = new ManualResetEvent(false);
        BluetoothLEAdvertisementWatcher w = new BluetoothLEAdvertisementWatcher();
        w.ScanningMode = BluetoothLEScanningMode.Active;
        w.Received += (new TypedEventHandler<BluetoothLEAdvertisementWatcher, BluetoothLEAdvertisementReceivedEventArgs>(delegate (BluetoothLEAdvertisementWatcher sender, BluetoothLEAdvertisementReceivedEventArgs a)
        {
            string ln = a.Advertisement.LocalName;
            bool byName = name != null && ln != null && ln.Length > 2 && (string.Equals(ln, name, StringComparison.OrdinalIgnoreCase) || name.StartsWith(ln, StringComparison.OrdinalIgnoreCase));
            if (a.BluetoothAddress == addr || byName) { found = a.BluetoothAddress; hit.Set(); }
        }));
        w.Start();
        hit.WaitOne(ms);
        try { w.Stop(); } catch { }
        return found;
    }

    static void OnBleValue(GattCharacteristic sender, GattValueChangedEventArgs args)
    {
        if (!bleUp) return;
        byte[] data = FromBuffer(args.CharacteristicValue);
        if (data.Length > 0) Emit("RX " + Hex(data, data.Length));
    }

    static bool BleClose()
    {
        lock (bleLock)
        {
            bool had = bleUp || bleDev != null;
            bleUp = false;
            try { if (bleNotifyChar != null) bleNotifyChar.ValueChanged -= OnBleValue; } catch { }
            try { if (bleService != null) bleService.Dispose(); } catch { }
            try { if (bleSession != null) bleSession.Dispose(); } catch { }
            try { if (bleDev != null) bleDev.Dispose(); } catch { }
            bleNotifyChar = null; bleWriteChar = null; bleService = null; bleSession = null; bleDev = null;
            return had;
        }
    }

    static void BleConnect(string arg)
    {
        Close("reconnect");
        string[] p = arg.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        if (p.Length < 4) { Emit("ERR connect: BLECONNECT needs <address> <service> <notify> <write> [name-hex]"); return; }
        string addrHex = p[0];
        ulong addr = Convert.ToUInt64(addrHex.Replace(":", ""), 16);
        Guid svcId = new Guid(p[1]);
        Guid notifyId = new Guid(p[2]);
        Guid writeId = new Guid(p[3]);
        string name = p.Length > 4 ? Encoding.UTF8.GetString(ParseHexCompact(p[4])) : null;
        try
        {
            Emit("INFO opening a Bluetooth LE link");
            BluetoothLEDevice dev = Wait(BluetoothLEDevice.FromBluetoothAddressAsync(addr), 15000);
            if (dev == null)
            {
                Emit("INFO no LE record for that address, listening for its advertisements");
                ulong found = ScanFor(addr, name, 8000);
                if (found != 0) dev = Wait(BluetoothLEDevice.FromBluetoothAddressAsync(found), 15000);
            }
            if (dev == null) { Emit("ERR connect: UNREACHABLE no Bluetooth LE device answered at that address"); return; }
            lock (bleLock) { bleDev = dev; }
            dev.ConnectionStatusChanged += (new TypedEventHandler<BluetoothLEDevice, object>(delegate (BluetoothLEDevice sender, object o)
            {
                if (bleUp && sender.ConnectionStatus == BluetoothConnectionStatus.Disconnected) Close("remote");
            }));

            // Keep the link up and let Windows negotiate the larger MTU.
            int mtu = 23;
            try
            {
                GattSession session = Wait(GattSession.FromDeviceIdAsync(dev.BluetoothDeviceId), 10000);
                session.MaintainConnection = true;
                lock (bleLock) { bleSession = session; }
                mtu = session.MaxPduSize;
            }
            catch (Exception e) { Emit("INFO GATT session: " + e.Message); }

            GattDeviceServicesResult sr = Wait(dev.GetGattServicesForUuidAsync(svcId, BluetoothCacheMode.Uncached), 20000);
            if (sr.Status != GattCommunicationStatus.Success || sr.Services.Count == 0)
            {
                string why = sr.Status == GattCommunicationStatus.Success ? "the device has no such service" : sr.Status.ToString();
                BleClose();
                Emit("ERR connect: " + (sr.Status == GattCommunicationStatus.Unreachable ? "UNREACHABLE " : "") + "GATT services: " + why);
                return;
            }
            GattDeviceService svc = sr.Services[0];
            lock (bleLock) { bleService = svc; }
            GattCharacteristicsResult nr = Wait(svc.GetCharacteristicsForUuidAsync(notifyId, BluetoothCacheMode.Uncached), 10000);
            GattCharacteristicsResult wr = Wait(svc.GetCharacteristicsForUuidAsync(writeId, BluetoothCacheMode.Uncached), 10000);
            if (nr.Status != GattCommunicationStatus.Success || nr.Characteristics.Count == 0 || wr.Status != GattCommunicationStatus.Success || wr.Characteristics.Count == 0)
            {
                BleClose();
                Emit("ERR connect: the service has no " + (nr.Characteristics.Count == 0 ? "notify" : "write") + " characteristic");
                return;
            }
            GattCharacteristic nc = nr.Characteristics[0];
            GattCharacteristic wc = wr.Characteristics[0];
            lock (bleLock) { bleNotifyChar = nc; bleWriteChar = wc; }
            nc.ValueChanged += OnBleValue;
            GattClientCharacteristicConfigurationDescriptorValue mode = (nc.CharacteristicProperties & GattCharacteristicProperties.Notify) != 0
                ? GattClientCharacteristicConfigurationDescriptorValue.Notify
                : GattClientCharacteristicConfigurationDescriptorValue.Indicate;
            GattCommunicationStatus cs = Wait(nc.WriteClientCharacteristicConfigurationDescriptorAsync(mode), 10000);
            if (cs != GattCommunicationStatus.Success)
            {
                BleClose();
                Emit("ERR connect: " + (cs == GattCommunicationStatus.Unreachable ? "UNREACHABLE " : "") + "could not subscribe to notifications: " + cs);
                return;
            }
            bleUp = true;
            Emit("INFO mtu " + mtu);
            Emit("CONNECTED " + addrHex + " " + svcId.ToString());
        }
        catch (Exception e)
        {
            BleClose();
            string m = e.Message;
            bool unreachable = e is TimeoutException || m.IndexOf("0x8000", StringComparison.Ordinal) >= 0;
            Emit("ERR connect: " + (unreachable ? "UNREACHABLE " : "") + m);
        }
    }

    static void BleWrite(byte[] data, bool withResponse)
    {
        GattCharacteristic c = bleWriteChar;
        if (c == null) throw new InvalidOperationException("not connected");
        GattWriteResult r = Wait(c.WriteValueWithResultAsync(ToBuffer(data), withResponse ? GattWriteOption.WriteWithResponse : GattWriteOption.WriteWithoutResponse), 8000);
        if (r.Status != GattCommunicationStatus.Success) throw new InvalidOperationException("BLE write " + r.Status);
    }
#endif

    static void ReadLoop(object o)
    {
        Socket s = (Socket)o;
        byte[] buf = new byte[4096];
        try
        {
            while (true)
            {
                int n = s.Receive(buf);
                if (n <= 0) break;
                Emit("RX " + Hex(buf, n));
            }
        }
        catch (Exception e)
        {
            if (sock == s) Emit("INFO read: " + e.Message);
        }
        if (sock == s) Close("remote");
    }

    public static void Run()
    {
        Emit("READY");
        string line;
        while ((line = Console.In.ReadLine()) != null)
        {
            line = line.Trim();
            if (line.Length == 0) continue;
            int sp = line.IndexOf(' ');
            string cmd = (sp < 0 ? line : line.Substring(0, sp)).ToUpperInvariant();
            string arg = sp < 0 ? "" : line.Substring(sp + 1).Trim();
            try
            {
                switch (cmd)
                {
                    case "LIST": List(); break;
                    case "CONNECT": Connect(arg); break;
                    case "BLECONNECT":
#if BLE
                        BleConnect(arg);
#else
                        Emit("ERR connect: Bluetooth LE needs the precompiled bridge (run npm run build:bridge)");
#endif
                        break;
                    case "TX":
                    case "TXNR":
                        byte[] data = ParseHex(arg);
#if BLE
                        if (bleUp) { BleWrite(data, cmd == "TX"); break; }
#endif
                        if (sock == null) { Emit("ERR not connected"); break; }
                        sock.Send(data);
                        break;
                    case "CLOSE": Close("requested"); break;
                    case "QUIT": Close("quit"); return;
                    default: Emit("ERR unknown command " + cmd); break;
                }
            }
            catch (Exception e)
            {
                Emit("ERR " + cmd.ToLowerInvariant() + ": " + e.Message);
                if (cmd == "TX" || cmd == "TXNR") Close("write failed");
            }
        }
        Close("stdin closed");
    }
}
