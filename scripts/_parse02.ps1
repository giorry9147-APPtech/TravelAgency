$path = "C:\Users\31621\Desktop\TravelAgency\02-mirror-pages.ps1"
$tokens = $null
$errors = $null
[System.Management.Automation.Language.Parser]::ParseFile($path, [ref]$tokens, [ref]$errors) | Out-Null
$lines = Get-Content -Path $path -Encoding UTF8
foreach ($e in $errors) {
  $ln = $e.Extent.StartLineNumber
  $col = $e.Extent.StartColumnNumber
  Write-Host ("Error L{0} C{1}: {2}" -f $ln,$col,$e.Message)
  if ($ln -ge 1 -and $ln -le $lines.Count) { Write-Host ("  >> " + $lines[$ln-1]) }
}
