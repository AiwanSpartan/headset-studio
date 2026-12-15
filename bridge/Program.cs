// Entry point for the precompiled bridge (HeadsetBridge.exe). bridge.ps1 still works for development.
public static class Program
{
    public static void Main()
    {
        System.Console.OutputEncoding = System.Text.Encoding.ASCII;
        SonyBridge.Run();
    }
}
