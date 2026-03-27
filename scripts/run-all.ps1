# ============================================================
# run-all.ps1  —  Voer alle migratiestappen achtereenvolgens uit
# Website : https://packedandreadytravel.com/
# ============================================================
# Gebruik:
#   PowerShell -ExecutionPolicy Bypass -File run-all.ps1
#
# Of om individuele stappen over te slaan:
#   PowerShell -ExecutionPolicy Bypass -File run-all.ps1 -SkipSteps 1,3
# ============================================================

param(
    [int[]]$SkipSteps = @()
)

$ScriptDir = $PSScriptRoot
$StartTime = Get-Date

function Write-Banner {
    param([string]$Title, [int]$Step)
    Write-Host ""
    Write-Host "======================================================" -ForegroundColor Cyan
    Write-Host "  STAP $Step — $Title" -ForegroundColor Cyan
    Write-Host "======================================================" -ForegroundColor Cyan
}

function Run-Step {
    param([int]$Step, [string]$Title, [string]$Script)
    if ($SkipSteps -contains $Step) {
        Write-Host ""
        Write-Host "  Stap $Step overgeslagen (SkipSteps)." -ForegroundColor Yellow
        return
    }
    Write-Banner -Title $Title -Step $Step
    $scriptPath = Join-Path $ScriptDir $Script
    if (-not (Test-Path $scriptPath)) {
        Write-Host "  SCRIPT NIET GEVONDEN: $scriptPath" -ForegroundColor Red
        return
    }
    & powershell.exe -ExecutionPolicy Bypass -File $scriptPath
    if ($LASTEXITCODE -and $LASTEXITCODE -ne 0) {
        Write-Host "  Stap $Step beëindigd met foutcode $LASTEXITCODE" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "##################################################" -ForegroundColor Green
Write-Host "##  WEB-MIGRATIE: packedandreadytravel.com      ##" -ForegroundColor Green
Write-Host "##  Start: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')               ##" -ForegroundColor Green
Write-Host "##################################################" -ForegroundColor Green

Run-Step -Step 1 -Title "Analyseer de live site"       -Script "01-analyze.ps1"
Run-Step -Step 2 -Title "Mirror alle pagina's"          -Script "02-mirror-pages.ps1"
Run-Step -Step 3 -Title "Download alle assets"          -Script "03-download-assets.ps1"
Run-Step -Step 4 -Title "Herschrijf paden naar /"       -Script "04-rewrite-paths.ps1"
Run-Step -Step 5 -Title "Verifieer & genereer rapport"  -Script "05-verify-report.ps1"

$EndTime  = Get-Date
$Duration = ($EndTime - $StartTime).ToString("hh\:mm\:ss")

Write-Host ""
Write-Host "##################################################" -ForegroundColor Green
Write-Host "##  MIGRATIE GEREED                             ##" -ForegroundColor Green
Write-Host "##  Duur: $Duration                           ##" -ForegroundColor Green
Write-Host "##  Rapport: _FINAL-REPORT.txt                 ##" -ForegroundColor Green
Write-Host "##################################################" -ForegroundColor Green
Write-Host ""
Write-Host "Lokaal te openen via VS Code Live Server of:" -ForegroundColor Yellow
Write-Host "  cd `"$ScriptDir`"" -ForegroundColor Yellow
Write-Host "  python -m http.server 8080" -ForegroundColor Yellow
Write-Host "  Open: http://localhost:8080/" -ForegroundColor Yellow
