// Native Bluetooth Classic (RFCOMM) bridge for Windows.
// Compiled at runtime by Windows PowerShell (Add-Type), so it must stay C# 5 compatible.
//
// Talks line-based text over stdin/stdout:
//   in : LIST | CONNECT <12-hex-address> [uuid,uuid,...] | TX <hex bytes> | CLOSE | QUIT
//   out: READY | DEV <address> <utf8-name-as-hex> | LISTED | CONNECTED <address> <uuid>
//        RX <hex bytes> | CLOSED <reason> | ERR <message> | INFO <message>
using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using Microsoft.Win32;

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
        Socket s = sock;
        sock = null;
        if (s != null)
        {
            try { s.Shutdown(SocketShutdown.Both); } catch { }
            try { s.Close(); } catch { }
            Emit("CLOSED " + reason);
        }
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
                    case "TX":
                        if (sock == null) { Emit("ERR not connected"); break; }
                        byte[] data = ParseHex(arg);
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
                if (cmd == "TX") Close("write failed");
            }
        }
        Close("stdin closed");
    }
}
