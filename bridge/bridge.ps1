# Starts the native RFCOMM bridge. Run with Windows PowerShell 5.1 (powershell.exe),
# which compiles SonyBridge.cs with the .NET Framework that ships with Windows.
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::ASCII
try {
    Add-Type -TypeDefinition ([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'SonyBridge.cs'))) -Language CSharp
} catch {
    [Console]::Out.WriteLine("ERR compile: " + $_.Exception.Message)
    exit 1
}
[SonyBridge]::Run()
