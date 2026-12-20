# Pulsa Continue en el aviso Student Version File mientras Maya trabaja.
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes

$log = Join-Path $PSScriptRoot "_maya_dialog.log"
$deadline = (Get-Date).AddMinutes(25)
$clicked = 0
$root = [System.Windows.Automation.AutomationElement]::RootElement
$continueCond = New-Object System.Windows.Automation.PropertyCondition(
  [System.Windows.Automation.AutomationElement]::NameProperty,
  "Continue"
)
while ((Get-Date) -lt $deadline) {
  $mayaProcs = @(Get-Process maya -ErrorAction SilentlyContinue)
  foreach ($proc in $mayaProcs) {
    $pidCond = New-Object System.Windows.Automation.PropertyCondition(
      [System.Windows.Automation.AutomationElement]::ProcessIdProperty,
      $proc.Id
    )
    $wins = $root.FindAll([System.Windows.Automation.TreeScope]::Children, $pidCond)
    foreach ($win in $wins) {
      $btn = $win.FindFirst([System.Windows.Automation.TreeScope]::Descendants, $continueCond)
      if ($btn -ne $null) {
        try {
          $inv = $btn.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern)
          $inv.Invoke()
          $clicked++
          Add-Content -Path $log -Value ("CLICK " + (Get-Date -Format "HH:mm:ss"))
          Start-Sleep -Seconds 2
        } catch {
          Add-Content -Path $log -Value ("NO_BUTTON " + (Get-Date -Format "HH:mm:ss"))
        }
      }
    }
  }
  Start-Sleep -Milliseconds 600
}
Add-Content -Path $log -Value ("END clicks=" + $clicked)
