# ============================================================
# 02-mirror-pages.ps1  —  Download alle pagina's als lokale HTML
# Website : https://packedandreadytravel.com/
# Vereiste : _page-urls.txt gegenereerd door 01-analyze.ps1
# ============================================================

$Domain    = "packedandreadytravel.com"
$BaseURL   = "https://$Domain"
$OutputDir = $PSScriptRoot
$UrlFile   = Join-Path $OutputDir "_page-urls.txt"
$LogFile   = Join-Path $OutputDir "_mirror-log.txt"

$Headers = @{
    "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    "Accept"     = "text/html,application/xhtml+xml,*/*;q=0.8"
}

function Write-Log {
    param([string]$Msg)
    $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $line = "[$ts] $Msg"
    Write-Host $line
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
}

if (Test-Path $LogFile) { Remove-Item $LogFile -Force }

Write-Log "======================================================"
Write-Log " STAP 2 — MIRROR ALLE PAGINA'S"
Write-Log "======================================================"

# Controleer of URL-lijst bestaat; anders sitemap direct inlezen
if (-not (Test-Path $UrlFile)) {
    Write-Log "  _page-urls.txt niet gevonden. Voer eerst 01-analyze.ps1 uit."
    Write-Log "  Alternatief: direct sitemaps ophalen..."

    $allURLs = @()
    $sitemapIndex = "$BaseURL/sitemap_index.xml"
    try {
        $r = Invoke-WebRequest -Uri $sitemapIndex -Headers $Headers -UseBasicParsing
        $smPat = '<loc>\s*(https://[^<]+\.xml)\s*</loc>'
        foreach ($sub in [regex]::Matches($r.Content, $smPat)) {
            $subUrl = $sub.Groups[1].Value.Trim()
            try {
                $r2 = Invoke-WebRequest -Uri $subUrl `
                    -Headers $Headers -UseBasicParsing
                $eD  = [regex]::Escape($Domain)
                $lPat = '<loc>\s*(https://' + $eD + '[^<]*)\s*</loc>'
                foreach ($loc in [regex]::Matches($r2.Content, $lPat)) {
                    $url = $loc.Groups[1].Value.Trim()
                    if ($url -notmatch '\.xml$') { $allURLs += $url }
                }
            } catch {}
        }
    } catch {
        Write-Log "  FOUT: sitemap niet bereikbaar. Sluit af."
        exit 1
    }
    $allURLs = $allURLs | Select-Object -Unique | Sort-Object
    $allURLs | Set-Content -Path $UrlFile -Encoding UTF8
}

$pageURLs = Get-Content -Path $UrlFile -Encoding UTF8 | Where-Object { $_ -match "^https?://" }
Write-Log "  Totaal pagina-URLs te spiegelen: $($pageURLs.Count)"

$successCount = 0
$failCount    = 0
$createdFiles = @()

foreach ($url in $pageURLs) {
    # Bepaal lokaal pad
    $path = $url -replace "^https?://$([regex]::Escape($Domain))", ""
    if ($path -eq "" -or $path -eq "/") {
        $localDir  = $OutputDir
        $localFile = Join-Path $localDir "index.html"
    } else {
        # Verwijder query-strings en fragmenten voor padopbouw
        $cleanPath = $path -split '\?' | Select-Object -First 1
        $cleanPath = $cleanPath -split '#'  | Select-Object -First 1
        $cleanPath = $cleanPath.TrimEnd('/')

        $localDir  = Join-Path $OutputDir $cleanPath.TrimStart('/')
        $localFile = Join-Path $localDir "index.html"
    }

    # Maak map aan indien nodig
    if (-not (Test-Path $localDir)) {
        New-Item -ItemType Directory -Path $localDir -Force | Out-Null
    }

    Write-Log "  Downloaden: $url"
    try {
        $resp = Invoke-WebRequest -Uri $url -Headers $Headers `
            -UseBasicParsing -MaximumRedirection 5 -ErrorAction Stop
        $html = $resp.Content

        # Injecteer <base href="https://DOMEIN/"> direct na openings-<head>
        if ($html -match '<head[^>]*>') {
            $headTag = [regex]::Match($html, '<head[^>]*>').Value
            $baseTag = '<base href="' + $BaseURL + '/">'
            # Vervang alleen als er nog geen base-tag is
            if ($html -notmatch '<base\s+href') {
                $html = $html -replace [regex]::Escape($headTag), "$headTag`n    $baseTag"
            }
        }

        [System.IO.File]::WriteAllText($localFile, $html, [System.Text.Encoding]::UTF8)
        Write-Log "    Opgeslagen: $localFile"
        $createdFiles += $localFile
        $successCount++
    } catch {
        Write-Log "    FOUT: $_"
        $failCount++
    }

    # Kleine pauze om de server niet te overbelasten
    Start-Sleep -Milliseconds 400
}

# Sla overzicht op
$manifestFile = Join-Path $OutputDir "_created-html-files.txt"
$createdFiles | Set-Content -Path $manifestFile -Encoding UTF8

Write-Log ""
Write-Log "======================================================"
Write-Log " STAP 2 COMPLEET"
Write-Log "  Succesvol : $successCount pagina's"
Write-Log "  Mislukt   : $failCount pagina's"
Write-Log "  Manifest  : $manifestFile"
Write-Log "======================================================"
