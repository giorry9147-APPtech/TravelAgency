$path = "C:\Users\31621\Desktop\TravelAgency\site-migrate.ps1"
$tokens = $null
$errors = $null
[System.Management.Automation.Language.Parser]::ParseFile($path, [ref]$tokens, [ref]$errors) | Out-Null
if ($errors.Count -eq 0) {
  Write-Host "OK"
} else {
  foreach ($e in $errors) {
    Write-Host ("L{0} C{1}: {2}" -f $e.Extent.StartLineNumber, $e.Extent.StartColumnNumber, $e.Message)
  }
}
