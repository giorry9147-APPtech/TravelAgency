$base = "C:\Users\31621\Desktop\TravelAgency\"
foreach ($f in @("01-analyze.ps1","02-mirror-pages.ps1","03-download-assets.ps1","04-rewrite-paths.ps1","05-verify-report.ps1")) {
    $p = $base + $f
    $errors = $null
    $null = [System.Management.Automation.Language.Parser]::ParseFile($p, [ref]$null, [ref]$errors)
    if ($errors.Count -gt 0) {
        Write-Host "PARSE ERROR: $f" -ForegroundColor Red
        foreach ($e in $errors) { Write-Host "  Line $($e.Extent.StartLineNumber): $($e.Message)" }
    } else {
        Write-Host "OK: $f" -ForegroundColor Green
    }
}
