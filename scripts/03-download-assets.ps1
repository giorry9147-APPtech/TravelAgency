# ============================================================
# 03-download-assets.ps1  —  Download alle lokale assets
# Website : https://packedandreadytravel.com/
# ============================================================

$Domain    = "packedandreadytravel.com"
$BaseURL   = "https://$Domain"
$OutputDir = $PSScriptRoot
$LogFile   = Join-Path $OutputDir "_assets-log.txt"

$Headers = @{
    "User-Agent"   = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
    "Accept"       = "*/*"
    "Referer"      = "$BaseURL/"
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
Write-Log " STAP 3 — DOWNLOAD ALLE ASSETS"
Write-Log "======================================================"

# ---- Helper: URL → lokaal pad ----
function Get-LocalPath {
    param([string]$AssetURL)
    # Verwijder domein-prefix
    $rel = $AssetURL -replace "^https?://$([regex]::Escape($Domain))", ""
    # Verwijder query-string maar bewaar voor bestandsnaam-extensie als leeg
    $cleanRel = ($rel -split '\?')[0] -split '#' | Select-Object -First 1
    if ($cleanRel -eq "" -or $cleanRel -eq "/") { return $null }
    $localPath = Join-Path $OutputDir $cleanRel.TrimStart('/')
    return $localPath
}

# ---- Helper: Download asset ----
function Download-Asset {
    param([string]$Url, [string]$LocalPath)
    if ([string]::IsNullOrEmpty($LocalPath)) { return "skip" }
    if (Test-Path $LocalPath) { return "exists" }

    $dir = [System.IO.Path]::GetDirectoryName($LocalPath)
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    try {
        Invoke-WebRequest -Uri $Url -Headers $Headers -UseBasicParsing `
            -OutFile $LocalPath -MaximumRedirection 5 -ErrorAction Stop
        return "ok"
    } catch {
        return "fail:$_"
    }
}

# ---- Extracteer asset-URLs uit een HTML of CSS string ----
function Get-AssetURLs {
    param([string]$Content, [string]$SourceType)
    $urls = @()
    $escapedDomain = [regex]::Escape($Domain)

    if ($SourceType -eq "html") {
        # src="..."
        $p1 = 'src="(https?://' + $escapedDomain + '/[^">\s]+)"'
        $urls += [regex]::Matches($Content, $p1) | ForEach-Object { $_.Groups[1].Value }

        # href="..." — alleen statische assets
        $p2 = 'href="(https?://' + $escapedDomain + '/[^">\s]+\.(css|js|png|jpg|jpeg|gif|svg|webp|ico|woff|woff2|ttf|eot|otf|pdf|mp4|webm|ogg|mp3)(\?[^">\s]*)?)"'
        $urls += [regex]::Matches($Content, $p2) | ForEach-Object { $_.Groups[1].Value }

        # srcset="..."
        $p3 = 'srcset="(https?://[^"]+)"'
        $urls += [regex]::Matches($Content, $p3) | ForEach-Object {
            $_.Groups[1].Value -split ',' | ForEach-Object {
                $part = $_.Trim() -split '\s+' | Select-Object -First 1
                if ($part -match "^https?://$escapedDomain/") { $part }
            }
        }

        # data-src (lazy load)
        $p4 = 'data-src="(https?://' + $escapedDomain + '/[^">\s]+)"'
        $urls += [regex]::Matches($Content, $p4) | ForEach-Object { $_.Groups[1].Value }

        # url() in inline styles (with double quotes)
        $p5 = 'url\("(https?://' + $escapedDomain + '/[^")\s]+)"\)'
        $urls += [regex]::Matches($Content, $p5) | ForEach-Object { $_.Groups[1].Value }

        # url() without quotes
        $p6 = 'url\((https?://' + $escapedDomain + '/[^"' + "'" + ')\s]+)\)'
        $urls += [regex]::Matches($Content, $p6) | ForEach-Object { $_.Groups[1].Value }
    }

    if ($SourceType -eq "css") {
        # url() with double quotes
        $c1 = 'url\("(https?://' + $escapedDomain + '/[^")\s]+)"\)'
        $urls += [regex]::Matches($Content, $c1) | ForEach-Object { $_.Groups[1].Value }

        # url() without quotes
        $c2 = 'url\((https?://' + $escapedDomain + '/[^"' + "'" + ')\s]+)\)'
        $urls += [regex]::Matches($Content, $c2) | ForEach-Object { $_.Groups[1].Value }

        # @import with double quotes
        $c3 = '@import\s+"(https?://' + $escapedDomain + '/[^"]+\.css[^"]*)"'
        $urls += [regex]::Matches($Content, $c3) | ForEach-Object { $_.Groups[1].Value }
    }

    return $urls | Where-Object { $_ -ne $null -and $_ -ne "" } | Select-Object -Unique
}

# ---- Stap 3a: Verzamel HTML-bestanden ----
$htmlFiles = Get-ChildItem -Path $OutputDir -Filter "index.html" -Recurse |
             Where-Object { $_.FullName -notmatch '\\_' }
# Voeg ook de homepage toe
$homepageIndex = Join-Path $OutputDir "index.html"
if ((Test-Path $homepageIndex) -and ($htmlFiles.FullName -notcontains $homepageIndex)) {
    $htmlFiles = @([System.IO.FileInfo]$homepageIndex) + $htmlFiles
}

Write-Log "  HTML-bestanden gevonden: $($htmlFiles.Count)"

$assetQueue   = [System.Collections.Generic.HashSet[string]]::new()
$cssToScan    = [System.Collections.Generic.List[string]]::new()

# ---- Stap 3b: Scan alle HTML op asset-URLs ----
foreach ($file in $htmlFiles) {
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    $found   = Get-AssetURLs -Content $content -SourceType "html"
    foreach ($u in $found) { [void]$assetQueue.Add($u) }
}
Write-Log "  Asset-URLs gevonden uit HTML: $($assetQueue.Count)"

# ---- Stap 3c: Download alle assets ----
$downloaded = 0
$skipped    = 0
$failed     = 0
$failList   = @()

$total = $assetQueue.Count
$i     = 0

foreach ($assetUrl in $assetQueue) {
    $i++
    $localPath = Get-LocalPath -AssetURL $assetUrl
    $result    = Download-Asset -Url $assetUrl -LocalPath $localPath

    switch -Wildcard ($result) {
        "ok"     {
            Write-Log "  [$i/$total] OK  : $assetUrl"
            $downloaded++
            # Voeg CSS-bestanden toe voor latere scan
            if ($assetUrl -match '\.css(\?|$)') {
                $cssToScan.Add($localPath)
            }
        }
        "exists" {
            $skipped++
            # Ook al bestaande CSS-bestanden scannen
            if ($assetUrl -match '\.css(\?|$)' -and $localPath) {
                $cssToScan.Add($localPath)
            }
        }
        "skip"   { $skipped++ }
        "fail:*" {
            Write-Log "  [$i/$total] FAIL: $assetUrl — $($result.Substring(5))"
            $failed++
            $failList += $assetUrl
        }
    }
    Start-Sleep -Milliseconds 100
}

# ---- Stap 3d: Scan gedownloade CSS-bestanden op url() ----
Write-Log ""
Write-Log "  CSS-bestanden scannen op url()-verwijzingen ($($cssToScan.Count) bestanden)..."

$cssAssets = [System.Collections.Generic.HashSet[string]]::new()
foreach ($cssFile in ($cssToScan | Select-Object -Unique)) {
    if (-not (Test-Path $cssFile)) { continue }
    $cssContent = [System.IO.File]::ReadAllText($cssFile, [System.Text.Encoding]::UTF8)
    $found      = Get-AssetURLs -Content $cssContent -SourceType "css"
    foreach ($u in $found) {
        if (-not $assetQueue.Contains($u)) {
            [void]$cssAssets.Add($u)
        }
    }
}
Write-Log "  Extra assets gevonden in CSS: $($cssAssets.Count)"

foreach ($assetUrl in $cssAssets) {
    $localPath = Get-LocalPath -AssetURL $assetUrl
    $result    = Download-Asset -Url $assetUrl -LocalPath $localPath
    switch -Wildcard ($result) {
        "ok"     { $downloaded++; Write-Log "  CSS-asset OK: $assetUrl" }
        "exists" { $skipped++ }
        "fail:*" { $failed++; $failList += $assetUrl; Write-Log "  CSS-asset FAIL: $assetUrl" }
    }
    Start-Sleep -Milliseconds 80
}

# ---- Sla mislukte downloads op ----
if ($failList.Count -gt 0) {
    $failFile = Join-Path $OutputDir "_failed-downloads.txt"
    $failList | Set-Content -Path $failFile -Encoding UTF8
    Write-Log "  Mislukte downloads opgeslagen: $failFile"
}

Write-Log ""
Write-Log "======================================================"
Write-Log " STAP 3 COMPLEET"
Write-Log "  Gedownload  : $downloaded assets"
Write-Log "  Al aanwezig : $skipped assets"
Write-Log "  Mislukt     : $failed assets"
Write-Log "======================================================"
