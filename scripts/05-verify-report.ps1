# ============================================================
# 05-verify-report.ps1  —  Verifieer resultaat & genereer rapport
# Website : https://packedandreadytravel.com/
# ============================================================

$Domain    = "packedandreadytravel.com"
$BaseURL   = "https://$Domain"
$OutputDir = $PSScriptRoot
$ReportFile = Join-Path $OutputDir "_FINAL-REPORT.txt"

function Write-Report {
    param([string]$Msg)
    Write-Host $Msg
    Add-Content -Path $ReportFile -Value $Msg -Encoding UTF8
}

if (Test-Path $ReportFile) { Remove-Item $ReportFile -Force }

$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
Write-Report "======================================================"
Write-Report " MIGRATIE RAPPORT — packedandreadytravel.com"
Write-Report " Gegenereerd: $timestamp"
Write-Report "======================================================"
Write-Report ""

# ============================================================
# Sectie 1 — HTML-pagina's controleren
# ============================================================
Write-Report "--- 1. HTML-PAGINA'S CONTROLE ---"
Write-Report ""

$htmlFiles = Get-ChildItem -Path $OutputDir -Filter "*.html" -Recurse |
             Where-Object { $_.FullName -notmatch '\\_homepage-source' }

$totalPages         = 0
$okPages            = 0
$noBase             = @()
$noScript           = @()
$noStyle            = @()
$noCloseHTML        = @()
$remainingAbsolute  = @()

foreach ($file in $htmlFiles) {
    $totalPages++
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    $relPath = $file.FullName.Replace($OutputDir, "").TrimStart('\')
    $ok      = $true

    # Check 1: <base href="/">
    if ($content -notmatch '<base\s+href=["\'']/["\'']\s*/?>') {
        $noBase += $relPath
        $ok = $false
    }

    # Check 2: Ten minste één <script>
    if ($content -notmatch '<script[\s>]') {
        $noScript += $relPath
        $ok = $false
    }

    # Check 3: Ten minste één <style> of CSS-link
    if ($content -notmatch '<style[\s>]|<link[^>]+stylesheet') {
        $noStyle += $relPath
        $ok = $false
    }

    # Check 4: Eindigt op </html>
    $trimmed = $content.TrimEnd()
    if (-not ($trimmed -imatch '</html>\s*$')) {
        $noCloseHTML += $relPath
        $ok = $false
    }

    # Check 5: Geen resterende absolute https://domein/-verwijzingen
    if ($content -match "https?://$([regex]::Escape($Domain))/") {
        $remainingAbsolute += $relPath
        $ok = $false
    }

    if ($ok) { $okPages++ }
}

Write-Report "  Totaal HTML-pagina's gemirrord : $totalPages"
Write-Report "  Volledig OK                    : $okPages"
Write-Report ""

if ($noBase.Count -gt 0) {
    Write-Report "  WAARSCHUWING — Geen <base href='/'>:"
    foreach ($f in $noBase) { Write-Report "    - $f" }
    Write-Report ""
}
if ($noScript.Count -gt 0) {
    Write-Report "  WAARSCHUWING — Geen <script>-tag:"
    foreach ($f in $noScript) { Write-Report "    - $f" }
    Write-Report ""
}
if ($noStyle.Count -gt 0) {
    Write-Report "  WAARSCHUWING — Geen CSS-link of <style>:"
    foreach ($f in $noStyle) { Write-Report "    - $f" }
    Write-Report ""
}
if ($noCloseHTML.Count -gt 0) {
    Write-Report "  WAARSCHUWING — Ontbreekt </html>:"
    foreach ($f in $noCloseHTML) { Write-Report "    - $f" }
    Write-Report ""
}
if ($remainingAbsolute.Count -gt 0) {
    Write-Report "  WAARSCHUWING — Resterende absolute URLs naar domein:"
    foreach ($f in $remainingAbsolute) { Write-Report "    - $f" }
    Write-Report ""
}

if ($noBase.Count -eq 0 -and $noScript.Count -eq 0 -and $noStyle.Count -eq 0 -and
    $noCloseHTML.Count -eq 0 -and $remainingAbsolute.Count -eq 0) {
    Write-Report "  Alle checks geslaagd!"
    Write-Report ""
}

# ============================================================
# Sectie 2 — Asset statistieken
# ============================================================
Write-Report "--- 2. GEDOWNLOADE ASSETS ---"
Write-Report ""

$imgCount   = (Get-ChildItem -Path $OutputDir -Recurse -Include "*.jpg","*.jpeg","*.png","*.gif","*.svg","*.webp","*.ico" | Where-Object { $_.FullName -notmatch '\\_' }).Count
$cssCount   = (Get-ChildItem -Path $OutputDir -Recurse -Include "*.css" | Where-Object { $_.FullName -notmatch '\\_' }).Count
$jsCount    = (Get-ChildItem -Path $OutputDir -Recurse -Include "*.js"  | Where-Object { $_.FullName -notmatch '\\_' }).Count
$fontCount  = (Get-ChildItem -Path $OutputDir -Recurse -Include "*.woff","*.woff2","*.ttf","*.eot","*.otf" | Where-Object { $_.FullName -notmatch '\\_' }).Count

Write-Report "  Afbeeldingen (jpg/png/gif/svg/webp/ico) : $imgCount"
Write-Report "  CSS-bestanden                           : $cssCount"
Write-Report "  JavaScript-bestanden                    : $jsCount"
Write-Report "  Fonts (woff/woff2/ttf/eot/otf)          : $fontCount"
Write-Report ""

# Totale schijfgrootte
$allFiles  = Get-ChildItem -Path $OutputDir -Recurse -File | Where-Object { $_.FullName -notmatch '\\_' }
$totalSize = ($allFiles | Measure-Object -Property Length -Sum).Sum
$sizeMB    = [math]::Round($totalSize / 1MB, 2)
Write-Report "  Totaal bestanden : $($allFiles.Count)"
Write-Report "  Totale grootte   : $sizeMB MB"
Write-Report ""

# ============================================================
# Sectie 3 — Mislukte downloads
# ============================================================
$failFile = Join-Path $OutputDir "_failed-downloads.txt"
Write-Report "--- 3. MISLUKTE DOWNLOADS ---"
Write-Report ""
if (Test-Path $failFile) {
    $fails = Get-Content $failFile -Encoding UTF8 | Where-Object { $_ -ne "" }
    if ($fails.Count -gt 0) {
        Write-Report "  Totaal mislukt: $($fails.Count)"
        foreach ($f in $fails) { Write-Report "    - $f" }
    } else {
        Write-Report "  Geen mislukte downloads!"
    }
} else {
    Write-Report "  _failed-downloads.txt niet gevonden (stap 3 nog niet uitgevoerd, of 0 fouten)."
}
Write-Report ""

# ============================================================
# Sectie 4 — Herschreven paden
# ============================================================
Write-Report "--- 4. HERSCHREVEN PADEN ---"
Write-Report ""
$rewriteLog = Join-Path $OutputDir "_rewrite-log.txt"
if (Test-Path $rewriteLog) {
    $rewriteLines = Get-Content $rewriteLog -Encoding UTF8 | Where-Object { $_ -match "Herschreven" }
    Write-Report "  Totaal herschreven bestanden: $($rewriteLines.Count)"
    foreach ($l in $rewriteLines) { Write-Report "  $l" }
} else {
    Write-Report "  _rewrite-log.txt niet gevonden (stap 4 nog niet uitgevoerd)."
}
Write-Report ""

# ============================================================
# Sectie 5 — Externe afhankelijkheden
# ============================================================
Write-Report "--- 5. RESTERENDE EXTERNE AFHANKELIJKHEDEN ---"
Write-Report ""

$externalDeps = @()
foreach ($file in $htmlFiles) {
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    if ($content -match 'fonts\.googleapis\.com')     { $externalDeps += "Google Fonts CSS (fonts.googleapis.com)" }
    if ($content -match 'fonts\.gstatic\.com')        { $externalDeps += "Google Fonts Static (fonts.gstatic.com)" }
    if ($content -match 'maps\.googleapis\.com')      { $externalDeps += "Google Maps API" }
    if ($content -match 'www\.google-analytics\.com|googletagmanager') { $externalDeps += "Google Analytics / GTM" }
    if ($content -match 'ajax\.googleapis\.com')      { $externalDeps += "Google Ajax CDN" }
    if ($content -match 'cdnjs\.cloudflare\.com')     { $externalDeps += "Cloudflare CDN (cdnjs)" }
    if ($content -match 'cdn\.jsdelivr\.net')         { $externalDeps += "jsDelivr CDN" }
    if ($content -match 'facebook\.net|connect\.facebook') { $externalDeps += "Facebook SDK" }
    if ($content -match 'disqus\.com')                { $externalDeps += "Disqus Comments" }
}
$externalDeps = $externalDeps | Select-Object -Unique
if ($externalDeps.Count -gt 0) {
    Write-Report "  Let op: deze externe resources zijn nog steeds online benodigd:"
    foreach ($d in $externalDeps) { Write-Report "    - $d" }
    Write-Report "  Zonder internetverbinding zullen deze onderdelen niet laden."
} else {
    Write-Report "  Geen externe afhankelijkheden gedetecteerd."
}
Write-Report ""

# ============================================================
# Sectie 6 — Lokaal openen instructie
# ============================================================
Write-Report "======================================================"
Write-Report " HOE DE SITE LOKAAL TE OPENEN"
Write-Report "======================================================"
Write-Report ""
Write-Report " Optie 1 — VS Code Live Server (aanbevolen):"
Write-Report "   1. Installeer de extensie 'Live Server' (ritwickdey.liveserver)"
Write-Report "   2. Open de map '$OutputDir' in VS Code"
Write-Report "   3. Klik rechts op 'index.html' → 'Open with Live Server'"
Write-Report "   4. De site opent op: http://127.0.0.1:5500/"
Write-Report ""
Write-Report " Optie 2 — Python HTTP server:"
Write-Report "   cd `"$OutputDir`""
Write-Report "   python -m http.server 8080"
Write-Report "   Open: http://localhost:8080/"
Write-Report ""
Write-Report " Optie 3 — Node.js serve:"
Write-Report "   npx serve `"$OutputDir`" -p 8080"
Write-Report "   Open: http://localhost:8080/"
Write-Report ""
Write-Report " BELANGRIJK: Open de bestanden NIET direct als file:// in de browser."
Write-Report " Gebruik altijd een lokale webserver voor correcte root-relative paden."
Write-Report ""
Write-Report "======================================================"
Write-Report " RAPPORT KLAAR: $ReportFile"
Write-Report "======================================================"

Write-Host ""
Write-Host "Rapport opgeslagen: $ReportFile" -ForegroundColor Green
