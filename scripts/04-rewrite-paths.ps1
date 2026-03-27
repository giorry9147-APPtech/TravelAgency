# ============================================================
# 04-rewrite-paths.ps1  —  Herschrijf absolute URLs naar root-relative
# Website : https://packedandreadytravel.com/
# ============================================================

$Domain    = "packedandreadytravel.com"
$BaseURL   = "https://$Domain"
$OutputDir = $PSScriptRoot
$LogFile   = Join-Path $OutputDir "_rewrite-log.txt"

function Write-Log {
    param([string]$Msg)
    $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $line = "[$ts] $Msg"
    Write-Host $line
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
}

if (Test-Path $LogFile) { Remove-Item $LogFile -Force }

Write-Log "======================================================"
Write-Log " STAP 4 — HERSCHRIJF ALLE PADEN NAAR ROOT-RELATIVE"
Write-Log "======================================================"

$totalHTML    = 0
$totalCSS     = 0
$totalJS      = 0
$totalChanged = 0

# ============================================================
# FUNCTIE: Vervang URLs in bestand
# ============================================================
function Rewrite-File {
    param(
        [string]$FilePath,
        [string]$FileType   # html | css | js
    )

    $original = [System.IO.File]::ReadAllText($FilePath, [System.Text.Encoding]::UTF8)
    $content  = $original

    # Vervang https://packedandreadytravel.com/ → /
    $content = $content -replace "https://$([regex]::Escape($Domain))/", "/"
    # Vervang ook http:// variant
    $content = $content -replace "http://$([regex]::Escape($Domain))/", "/"

    if ($FileType -eq "html") {
        # Update ou de base-tag (met domein) naar root-relative
        $content = $content -replace '<base\s+href=["\'']/["\'']\s*/?>', '<base href="/">'
        $content = $content -replace '<base\s+href=["\'']https?://[^"'']+["\''](\s*/)?>', '<base href="/">'
        # Zorg dat er een base-tag is direct na <head>
        if ($content -notmatch '<base\s+href=["\'']/["\'']\s*/?>') {
            $content = $content -replace '(<head[^>]*>)', '$1' + "`n    " + '<base href="/">'
        }
    }

    if ($content -ne $original) {
        [System.IO.File]::WriteAllText($FilePath, $content, [System.Text.Encoding]::UTF8)
        return $true
    }
    return $false
}

# ============================================================
# HTML-bestanden herschrijven
# ============================================================
Write-Log ""
Write-Log "--- HTML-bestanden herschrijven ---"

$htmlFiles = Get-ChildItem -Path $OutputDir -Filter "*.html" -Recurse |
             Where-Object { $_.FullName -notmatch '\\_homepage-source' }

foreach ($file in $htmlFiles) {
    $totalHTML++
    $changed = Rewrite-File -FilePath $file.FullName -FileType "html"
    if ($changed) {
        $totalChanged++
        Write-Log "  Herschreven (HTML): $($file.FullName)"
    }
}
Write-Log "  HTML bestanden verwerkt: $totalHTML"

# ============================================================
# CSS-bestanden herschrijven
# ============================================================
Write-Log ""
Write-Log "--- CSS-bestanden herschrijven ---"

$cssFiles = Get-ChildItem -Path $OutputDir -Filter "*.css" -Recurse
foreach ($file in $cssFiles) {
    $totalCSS++
    $changed = Rewrite-File -FilePath $file.FullName -FileType "css"
    if ($changed) {
        $totalChanged++
        Write-Log "  Herschreven (CSS) : $($file.FullName)"
    }
}
Write-Log "  CSS bestanden verwerkt: $totalCSS"

# ============================================================
# JS-bestanden herschrijven
# ============================================================
Write-Log ""
Write-Log "--- JS-bestanden herschrijven ---"

$jsFiles = Get-ChildItem -Path $OutputDir -Filter "*.js" -Recurse
foreach ($file in $jsFiles) {
    $totalJS++
    $changed = Rewrite-File -FilePath $file.FullName -FileType "js"
    if ($changed) {
        $totalChanged++
        Write-Log "  Herschreven (JS)  : $($file.FullName)"
    }
}
Write-Log "  JS bestanden verwerkt: $totalJS"

# ============================================================
# Rapport
# ============================================================
Write-Log ""
Write-Log "======================================================"
Write-Log " STAP 4 COMPLEET"
Write-Log "  HTML verwerkt   : $totalHTML"
Write-Log "  CSS verwerkt    : $totalCSS"
Write-Log "  JS verwerkt     : $totalJS"
Write-Log "  Totaal gewijzigd: $totalChanged bestanden"
Write-Log "======================================================"
