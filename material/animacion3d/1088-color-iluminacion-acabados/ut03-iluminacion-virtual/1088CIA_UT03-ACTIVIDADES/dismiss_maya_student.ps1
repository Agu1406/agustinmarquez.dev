# Pulsa Continue en el aviso Student Version File mientras Maya trabaja.
Add-Type @"
using System;
using System.Runtime.InteropServices;
using System.Text;
public class MayaDlg {
  [DllImport("user32.dll", CharSet = CharSet.Unicode)]
  public static extern IntPtr FindWindow(string lpClassName, string lpWindowName);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)]
  public static extern IntPtr FindWindowEx(IntPtr parent, IntPtr child, string cls, string title);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern IntPtr SendMessage(IntPtr hWnd, uint Msg, IntPtr wParam, IntPtr lParam);
  public const uint BM_CLICK = 0x00F5;
}
"@

$log = Join-Path $PSScriptRoot "_maya_dialog.log"
$deadline = (Get-Date).AddMinutes(25)
$clicked = 0
while ((Get-Date) -lt $deadline) {
  $dlg = [MayaDlg]::FindWindow($null, "Student Version File")
  if ($dlg -ne [IntPtr]::Zero) {
    [void][MayaDlg]::SetForegroundWindow($dlg)
    $btn = [MayaDlg]::FindWindowEx($dlg, [IntPtr]::Zero, "Button", "Continue")
    if ($btn -eq [IntPtr]::Zero) {
      $btn = [MayaDlg]::FindWindowEx($dlg, [IntPtr]::Zero, $null, "Continue")
    }
    if ($btn -ne [IntPtr]::Zero) {
      [void][MayaDlg]::SendMessage($btn, [MayaDlg]::BM_CLICK, [IntPtr]::Zero, [IntPtr]::Zero)
      $clicked++
      Add-Content -Path $log -Value ("CLICK " + (Get-Date -Format "HH:mm:ss"))
      Start-Sleep -Seconds 2
    } else {
      Add-Content -Path $log -Value ("NO_BUTTON " + (Get-Date -Format "HH:mm:ss"))
    }
  }
  Start-Sleep -Milliseconds 600
}
Add-Content -Path $log -Value ("END clicks=" + $clicked)
