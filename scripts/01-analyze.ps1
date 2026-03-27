# ============================================================
# 01-analyze.ps1  —  Analyseer de live website
# Website : https://packedandreadytravel.com/
# ============================================================

$Domain    = "packedandreadytravel.com"
$BaseURL   = "https://$Domain"
$OutputDir = $PSScriptRoot
$LogFile   = Join-Path $OutputDir "_analysis-report.txt"

$Headers = @{
    "User-Agent"      = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
    "Accept"          = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    "Accept-Language" = "nl,en;q=0.9"
}

function Write-Log {
    param([string]$Msg)
    $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $line = "[$ts] $Msg"
    Write-Host $line
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
}

# Wis oud rapport
if (Test-Path $LogFile) { Remove-Item $LogFile -Force }

Write-Log "======================================================"
Write-Log " STAP 1 — ANALYSE: $BaseURL"
Write-Log "======================================================"

# ---- Download homepage HTML ----
Write-Log "Homepage ophalen..."
try {
    $resp = Invoke-WebRequest -Uri $BaseURL -Headers $Headers `
        -UseBasicParsing -MaximumRedirection 5
    $HomepageHTML = $resp.Content
    $HomepageFile = Join-Path $OutputDir "_homepage-source.html"
    [System.IO.File]::WriteAllText(
        $HomepageFile, $HomepageHTML, [System.Text.Encoding]::UTF8)
    Write-Log "  Homepage opgeslagen: $HomepageFile"
} catch {
    Write-Log "  FOUT bij ophalen homepage: $_"
    exit 1
}

# ---- CMS detectie ----
Write-Log ""
Write-Log "--- CMS / Thema detectie ---"
if ($HomepageHTML -match '/wp-content/') {
    Write-Log "  CMS      : WordPress"
} elseif ($HomepageHTML -match 'cm4all') {
    Write-Log "  CMS      : cm4all"
} elseif ($HomepageHTML -match 'wixsite|wix\.com') {
    Write-Log "  CMS      : Wix"
} else {
    Write-Log "  CMS      : Onbekend / Statisch"
}

if ($HomepageHTML -match 'elementor') {
    Write-Log "  Pagebuilder: Elementor"
}
if ($HomepageHTML -match '/neve/') {
    Write-Log "  Thema    : Neve"
}
if ($HomepageHTML -match 'jet-') {
    Write-Log "  Plugin   : JetPlugins (Crocoblock)"
}

# ---- CSS bestanden ----
Write-Log ""
Write-Log "--- CSS bestanden (extern) ---"
$pCss1 = 'stylesheet[^>]+href="([^"]+)"'
$pCss2 = 'href="([^"]+\.css)"'
foreach ($m in [regex]::Matches($HomepageHTML, $pCss1)) {
    Write-Log "  CSS: $($m.Groups[1].Value)"
}
foreach ($m in [regex]::Matches($HomepageHTML, $pCss2)) {
    Write-Log "  CSS: $($m.Groups[1].Value)"
}

# ---- JS bestanden ----
Write-Log ""
Write-Log "--- JavaScript bestanden ---"
$pJs = 'src="([^"]+\.js[^"]*)"'
foreach ($m in [regex]::Matches($HomepageHTML, $pJs)) {
    Write-Log "  JS : $($m.Groups[1].Value)"
}

# ---- Root-relative paden ----
Write-Log ""
Write-Log "--- Root-relative paden gedetecteerd ---"
$rootPaths = @()
if ($HomepageHTML -match '/wp-content/')     { $rootPaths += "/wp-content/" }
if ($HomepageHTML -match '/wp-includes/')    { $rootPaths += "/wp-includes/" }
if ($HomepageHTML -match '/elementor/')      { $rootPaths += "/elementor/" }
if ($HomepageHTML -match '/.cm4all/')        { $rootPaths += "/.cm4all/" }
if ($HomepageHTML -match '/assets/')         { $rootPaths += "/assets/" }
foreach ($p in $rootPaths) { Write-Log "  $p" }

# ---- Sitemaps ----
Write-Log ""
Write-Log "--- Sitemaps ---"
$sitemapURLs = @(
    "$BaseURL/sitemap.xml",
    "$BaseURL/sitemap_index.xml",
    "$BaseURL/wp-sitemap.xml"
)

$foundSitemaps   = @()
$allPageURLs     = @()

foreach ($sm in $sitemapURLs) {
    try {
        $r = Invoke-WebRequest -Uri $sm -Headers $Headers `
            -UseBasicParsing -MaximumRedirection 3 -ErrorAction Stop
        Write-Log "  Gevonden: $sm"
        $foundSitemaps += $sm

        $subPat = '<loc>\s*(https://[^<]+sitemap[^<]*\.xml)\s*</loc>'
        foreach ($sub in [regex]::Matches($r.Content, $subPat)) {
            $subUrl = $sub.Groups[1].Value.Trim()
            Write-Log "    Sub-sitemap: $subUrl"
            $foundSitemaps += $subUrl
        }
        break
    } catch {
        Write-Log "  Niet gevonden: $sm"
    }
}

# ---- Verzamel alle pagina-URLs uit sitemaps ----
Write-Log ""
Write-Log "--- Pagina-URLs verzamelen uit sitemaps ---"
$processedSitemaps = @{}
$eDomain = [regex]::Escape($Domain)

foreach ($sm in ($foundSitemaps | Select-Object -Unique)) {
    if ($processedSitemaps.ContainsKey($sm)) { continue }
    $processedSitemaps[$sm] = $true
    try {
        $r = Invoke-WebRequest -Uri $sm -Headers $Headers `
            -UseBasicParsing -MaximumRedirection 3 -ErrorAction Stop
        $xml = $r.Content

        $subPat = '<loc>\s*(https://[^<]+\.xml)\s*</loc>'
        foreach ($sub in [regex]::Matches($xml, $subPat)) {
            $subUrl = $sub.Groups[1].Value.Trim()
            if (-not $processedSitemaps.ContainsKey($subUrl)) {
                Write-Log "  Verwerken sub-sitemap: $subUrl"
                try {
                    $r2 = Invoke-WebRequest -Uri $subUrl `
                        -Headers $Headers -UseBasicParsing -ErrorAction Stop
                    $locPat = '<loc>\s*(https://' + $eDomain + '[^<]*)\s*</loc>'
                    foreach ($loc in [regex]::Matches($r2.Content, $locPat)) {
                        $url = $loc.Groups[1].Value.Trim()
                        if ($url -notmatch '\.xml$') { $allPageURLs += $url }
                    }
                    $processedSitemaps[$subUrl] = $true
                } catch {
                    Write-Log "  FOUT sub-sitemap $subUrl : $_"
                }
            }
        }

        $locPat = '<loc>\s*(https://' + $eDomain + '[^<]*)\s*</loc>'
        foreach ($loc in [regex]::Matches($xml, $locPat)) {
            $url = $loc.Groups[1].Value.Trim()
            if ($url -notmatch '\.xml$') { $allPageURLs += $url }
        }
    } catch {
        Write-Log "  FOUT sitemap $sm : $_"
    }
}

$allPageURLs = $allPageURLs | Select-Object -Unique | Sort-Object
Write-Log ""
Write-Log "--- Totaal gevonden pagina-URLs: $($allPageURLs.Count) ---"
foreach ($u in $allPageURLs) { Write-Log "  $u" }
$urlListFile = Join-Path $OutputDir "_page-urls.txt"
$allPageURLs | Set-Content -Path $urlListFile -Encoding UTF8
Write-Log ""
Write-Log "URL-lijst opgeslagen: $urlListFile"

# ---- Controleer externe afhankelijkheden ----
Write-Log ""
Write-Log "--- Externe afhankelijkheden (CDN / derde partijen) ---"
$externals = @()
if ($HomepageHTML -match 'fonts\.googleapis\.com')  { $externals += "Google Fonts (fonts.googleapis.com)" }
if ($HomepageHTML -match 'fonts\.gstatic\.com')     { $externals += "Google Fonts Static (fonts.gstatic.com)" }
if ($HomepageHTML -match 'ajax\.googleapis\.com')   { $externals += "Google Ajax CDN" }
if ($HomepageHTML -match 'cdnjs\.cloudflare\.com')  { $externals += "Cloudflare CDN (cdnjs)" }
if ($HomepageHTML -match 'cdn\.jsdelivr\.net')      { $externals += "jsDelivr CDN" }
if ($HomepageHTML -match 'maps\.googleapis\.com')   { $externals += "Google Maps API" }
if ($HomepageHTML -match 'www\.google-analytics\.com|gtag') { $externals += "Google Analytics / GTM" }
if ($HomepageHTML -match 'facebook\.net|fb\.com')  { $externals += "Facebook SDK" }
if ($externals.Count -eq 0) { $externals += "(geen gevonden op homepage)" }
foreach ($e in $externals) { Write-Log "  $e" }

Write-Log ""
Write-Log "======================================================"
Write-Log " ANALYSE COMPLEET — zie: $LogFile"
Write-Log "======================================================"
