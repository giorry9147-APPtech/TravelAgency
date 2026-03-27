param(
  [string]$Domain = "packedandreadytravel.com",
  [string]$RootDir = $PSScriptRoot
)

$ErrorActionPreference = "Stop"
$BaseUrl = "https://$Domain"
$Headers = @{"User-Agent"="Mozilla/5.0";"Accept"="text/html,*/*;q=0.8"}

$Log = Join-Path $RootDir "_migration-log.txt"
$Report = Join-Path $RootDir "_FINAL-REPORT.txt"
$Failed = Join-Path $RootDir "_failed-downloads.txt"
$PageFile = Join-Path $RootDir "_page-urls.txt"
$HtmlManifest = Join-Path $RootDir "_created-html-files.txt"

foreach($f in @($Log,$Report,$Failed,$PageFile,$HtmlManifest)){
  if(Test-Path $f){ Remove-Item $f -Force }
}

function LogLine([string]$t){
  $l = "[{0}] {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $t
  Write-Host $l
  Add-Content -Path $Log -Value $l -Encoding UTF8
}

function RepLine([string]$t){
  Write-Host $t
  Add-Content -Path $Report -Value $t -Encoding UTF8
}

function FetchText([string]$url){
  return (Invoke-WebRequest -Uri $url -Headers $Headers -UseBasicParsing -MaximumRedirection 5).Content
}

function ToLocalPath([string]$url){
  $u = [Uri]$url
  if($u.Host -ne $Domain){ return $null }
  $p = $u.AbsolutePath
  if([string]::IsNullOrWhiteSpace($p)){ $p = "/" }
  if($p.EndsWith("/")){ $p = $p + "index.html" }
  if(-not [IO.Path]::GetExtension($p)){ $p = $p.TrimEnd("/") + "/index.html" }
  $rel = $p.TrimStart("/")
  if([string]::IsNullOrWhiteSpace($rel)){ $rel = "index.html" }
  return (Join-Path $RootDir $rel)
}

function SaveText([string]$path,[string]$text){
  $d = [IO.Path]::GetDirectoryName($path)
  if($d -and -not (Test-Path $d)){ New-Item -Path $d -ItemType Directory -Force | Out-Null }
  [IO.File]::WriteAllText($path,$text,[Text.Encoding]::UTF8)
}

function AddBase([string]$html,[string]$base){
  if($html -match "<base\\s+href="){ return $html }
  return [Regex]::Replace($html,"<head[^>]*>",('$0`n    <base href="' + $base + '/">'),"IgnoreCase")
}

function NormalizeUrl([string]$raw,[string]$pageUrl){
  if([string]::IsNullOrWhiteSpace($raw)){ return $null }
  $s = $raw.Trim().Trim("`"","'",",")
  if($s.StartsWith("data:")){ return $null }
  if($s.StartsWith("javascript:")){ return $null }
  if($s.StartsWith("mailto:")){ return $null }
  if($s.StartsWith("tel:")){ return $null }
  if($s.StartsWith("#")){ return $null }
  if($s.StartsWith("//")){ return ("https:" + $s) }
  if($s -match "^https?://"){ return $s }
  if($s.StartsWith("/")){ return ($BaseUrl + $s) }
  try {
    return ([Uri]::new([Uri]$pageUrl,$s)).AbsoluteUri
  } catch {
    return $null
  }
}

function CleanCandidateUrl([string]$u){
  if([string]::IsNullOrWhiteSpace($u)){ return $null }
  $s = $u.Trim().Trim(']','[',')','(','"',"'",',',';')
  return $s
}

function IsAsset([string]$url){
  try { $u=[Uri]$url } catch { return $false }
  if($u.Host -ne $Domain){ return $false }
  $p = $u.AbsolutePath.ToLowerInvariant()
  if($p.EndsWith("/")){ return $false }
  $ext = [IO.Path]::GetExtension($p)
  return @(".css",".js",".jpg",".jpeg",".png",".gif",".svg",".webp",".ico",".woff",".woff2",".ttf",".eot",".otf",".pdf",".mp4",".webm",".ogg",".mp3",".json") -contains $ext
}

function TryDownloadToPath([string]$url,[string]$localPath){
  try {
    $dir = [IO.Path]::GetDirectoryName($localPath)
    if($dir -and -not (Test-Path $dir)){
      New-Item -Path $dir -ItemType Directory -Force | Out-Null
    }
    Invoke-WebRequest -Uri $url -Headers $Headers -UseBasicParsing -OutFile $localPath -MaximumRedirection 5
    return $true
  } catch {
    return $false
  }
}

LogLine "STEP 1 Analyse"
$homeHtml = FetchText $BaseUrl
SaveText (Join-Path $RootDir "_homepage-source.html") $homeHtml
$cms = "Unknown"
if($homeHtml -match "/wp-content/"){ $cms = "WordPress" }
if($homeHtml -match "elementor"){ $cms += " + Elementor" }
LogLine ("CMS: " + $cms)

$sitemapCandidates = @("$BaseUrl/sitemap.xml","$BaseUrl/sitemap_index.xml","$BaseUrl/wp-sitemap.xml")
$sitemap = $null
foreach($s in $sitemapCandidates){
  try {
    $txt = FetchText $s
    if($txt -match "sitemap|urlset|loc"){ $sitemap = $s; break }
  } catch {}
}
if(-not $sitemap){ throw "Geen sitemap gevonden" }
LogLine ("Sitemap: " + $sitemap)

LogLine "STEP 2 Pagina's mirroren"
$queue = [Collections.Generic.Queue[string]]::new()
$seenSitemap = [Collections.Generic.HashSet[string]]::new()
$pageSet = [Collections.Generic.HashSet[string]]::new()
$queue.Enqueue($sitemap)

while($queue.Count -gt 0){
  $sm = $queue.Dequeue()
  if($seenSitemap.Contains($sm)){ continue }
  [void]$seenSitemap.Add($sm)
  try { $txt = FetchText $sm } catch { continue }

  foreach($m in [Regex]::Matches($txt,"https?://" + [Regex]::Escape($Domain) + "[^\""""\s<>)]+","IgnoreCase")){
    $u = CleanCandidateUrl $m.Value
    if(-not $u){ continue }
    try { $uu = [Uri]$u } catch { continue }
    if($uu.AbsolutePath.ToLowerInvariant().EndsWith(".xml")){
      if(-not $seenSitemap.Contains($uu.AbsoluteUri)){ $queue.Enqueue($uu.AbsoluteUri) }
    } else {
      [void]$pageSet.Add($uu.AbsoluteUri)
    }
  }

  foreach($m in [Regex]::Matches($txt,"<loc>\s*([^<]+)\s*</loc>","IgnoreCase")){
    $u = CleanCandidateUrl $m.Groups[1].Value
    if(-not $u){ continue }
    if($u -notmatch ("^https?://" + [Regex]::Escape($Domain))){ continue }
    try { $uu = [Uri]$u } catch { continue }
    if($uu.AbsolutePath.ToLowerInvariant().EndsWith(".xml")){
      if(-not $seenSitemap.Contains($uu.AbsoluteUri)){ $queue.Enqueue($uu.AbsoluteUri) }
    } else {
      [void]$pageSet.Add($uu.AbsoluteUri)
    }
  }
}

[void]$pageSet.Add("$BaseUrl/")
$pages = @($pageSet | Sort-Object)
$pages | Set-Content -Path $PageFile -Encoding UTF8
LogLine ("Pagina URLs: " + $pages.Count)

$created = [Collections.Generic.List[string]]::new()
$pageFails = [Collections.Generic.List[string]]::new()
foreach($u in $pages){
  try {
    $html = FetchText $u
    $html = AddBase $html $BaseUrl
    $loc = ToLocalPath $u
    SaveText $loc $html
    $rel = $loc.Replace($RootDir,"").TrimStart("\\")
    $created.Add($rel)
  } catch {
    $pageFails.Add($u)
  }
  Start-Sleep -Milliseconds 120
}
$created | Set-Content -Path $HtmlManifest -Encoding UTF8
LogLine ("Gemirrord: " + $created.Count)

LogLine "STEP 3 Assets downloaden"
$assetSet = [Collections.Generic.HashSet[string]]::new()
$htmlFiles = Get-ChildItem -Path $RootDir -Filter *.html -Recurse
foreach($f in $htmlFiles){
  $txt = [IO.File]::ReadAllText($f.FullName,[Text.Encoding]::UTF8)
  $pageUrl = "$BaseUrl/" + $f.FullName.Replace($RootDir,"").Replace("\\","/").TrimStart("/")

  foreach($m in [Regex]::Matches($txt,"https?://" + [Regex]::Escape($Domain) + "[^\""""\s<>)]+","IgnoreCase")){
    $u = NormalizeUrl $m.Value $pageUrl
    if((IsAsset $u)){ [void]$assetSet.Add($u) }
  }
  foreach($m in [Regex]::Matches($txt,"/[A-Za-z0-9._~!$&()*+,;=:@%/\-]+","IgnoreCase")){
    $u = NormalizeUrl $m.Value $pageUrl
    if((IsAsset $u)){ [void]$assetSet.Add($u) }
  }
}

$downloaded = [Collections.Generic.HashSet[string]]::new()
$assetFails = [Collections.Generic.List[string]]::new()
$recoveredFromFallback = 0

foreach($u in $assetSet){
  $loc = ToLocalPath $u
  if(-not $loc){ continue }
  $dir = [IO.Path]::GetDirectoryName($loc)
  if(-not (Test-Path $dir)){ New-Item -Path $dir -ItemType Directory -Force | Out-Null }
  if(Test-Path $loc){ continue }
  try {
    Invoke-WebRequest -Uri $u -Headers $Headers -UseBasicParsing -OutFile $loc -MaximumRedirection 5
    [void]$downloaded.Add($u)
  } catch {
    $assetFails.Add($u)
  }
  Start-Sleep -Milliseconds 50
}

$cssFiles = Get-ChildItem -Path $RootDir -Filter *.css -Recurse
foreach($css in $cssFiles){
  $txt = [IO.File]::ReadAllText($css.FullName,[Text.Encoding]::UTF8)
  $cssUrl = "$BaseUrl/" + $css.FullName.Replace($RootDir,"").Replace("\\","/").TrimStart("/")
  foreach($m in [Regex]::Matches($txt,"url\(([^\)]+)\)","IgnoreCase")){
    $raw = $m.Groups[1].Value
    $u = NormalizeUrl $raw $cssUrl
    if(-not (IsAsset $u)){ continue }
    $loc = ToLocalPath $u
    if(-not $loc){ continue }
    if(Test-Path $loc){ continue }
    $dir = [IO.Path]::GetDirectoryName($loc)
    if(-not (Test-Path $dir)){ New-Item -Path $dir -ItemType Directory -Force | Out-Null }
    try {
      Invoke-WebRequest -Uri $u -Headers $Headers -UseBasicParsing -OutFile $loc -MaximumRedirection 5
      [void]$downloaded.Add($u)
    } catch {
      $assetFails.Add($u)
    }
    Start-Sleep -Milliseconds 30
  }
}

# Extra fallback: probeer mislukte root-assets te herstellen via wp-content/uploads/*/*/bestandsnaam
if($assetFails.Count -gt 0){
  LogLine "STEP 3b Fallback herstel voor mislukte assets"

  $uploadDirs = [Collections.Generic.HashSet[string]]::new()

  foreach($u in $assetSet){
    try { $uu = [Uri]$u } catch { continue }
    $p = $uu.AbsolutePath
    if($p -match "^/wp-content/uploads/[0-9]{4}/[0-9]{2}/"){
      [void]$uploadDirs.Add(([IO.Path]::GetDirectoryName($p).Replace("\\","/")))
    }
  }

  $uploadsLocal = Join-Path $RootDir "wp-content\uploads"
  if(Test-Path $uploadsLocal){
    foreach($d in (Get-ChildItem -Path $uploadsLocal -Directory -Recurse)){
      $rel = $d.FullName.Replace($RootDir,"").Replace("\\","/")
      if($rel -match "^/wp-content/uploads/[0-9]{4}/[0-9]{2}$"){
        [void]$uploadDirs.Add($rel)
      }
    }
  }

  $remaining = [Collections.Generic.List[string]]::new()
  foreach($bad in $assetFails){
    $targetPath = ToLocalPath $bad
    if(-not $targetPath){ continue }
    if(Test-Path $targetPath){
      [void]$downloaded.Add($bad)
      continue
    }

    $fileName = [IO.Path]::GetFileName(([Uri]$bad).AbsolutePath)
    if([string]::IsNullOrWhiteSpace($fileName)){
      $remaining.Add($bad)
      continue
    }

    $found = $false
    foreach($dir in $uploadDirs){
      $candidate = "$BaseUrl$dir/$fileName"
      if(TryDownloadToPath $candidate $targetPath){
        [void]$downloaded.Add($candidate)
        $recoveredFromFallback++
        $found = $true
        break
      }
    }

    if(-not $found){ $remaining.Add($bad) }
  }

  # Tweede fallback: als bestandsnaam lokaal al bestaat, kopieer naar gevraagde root-locatie.
  if($remaining.Count -gt 0){
    $allLocalFiles = Get-ChildItem -Path $RootDir -File -Recurse
    $nameIndex = @{}
    foreach($lf in $allLocalFiles){
      if(-not $nameIndex.ContainsKey($lf.Name)){
        $nameIndex[$lf.Name] = $lf.FullName
      }
    }

    $remaining2 = [Collections.Generic.List[string]]::new()
    foreach($bad in $remaining){
      $targetPath = ToLocalPath $bad
      if(-not $targetPath){ continue }
      if(Test-Path $targetPath){ continue }

      $fileName = [IO.Path]::GetFileName(([Uri]$bad).AbsolutePath)
      if([string]::IsNullOrWhiteSpace($fileName)){
        $remaining2.Add($bad)
        continue
      }

      if($nameIndex.ContainsKey($fileName)){
        try {
          $src = $nameIndex[$fileName]
          $dir = [IO.Path]::GetDirectoryName($targetPath)
          if($dir -and -not (Test-Path $dir)){
            New-Item -Path $dir -ItemType Directory -Force | Out-Null
          }
          Copy-Item -Path $src -Destination $targetPath -Force
          $recoveredFromFallback++
        } catch {
          $remaining2.Add($bad)
        }
      } else {
        $remaining2.Add($bad)
      }
    }

    $assetFails = $remaining2
  } else {
    $assetFails = $remaining
  }
}

if($assetFails.Count -gt 0){
  $assetFails | Sort-Object -Unique | Set-Content -Path $Failed -Encoding UTF8
}

LogLine "STEP 4 Paden herschrijven"
$rewrite = 0
foreach($f in (Get-ChildItem -Path $RootDir -Recurse -Include *.html,*.css,*.js)){
  $txt = [IO.File]::ReadAllText($f.FullName,[Text.Encoding]::UTF8)
  $old = $txt
  $txt = $txt -replace ("https://" + [Regex]::Escape($Domain) + "/"), "/"
  $txt = $txt -replace ("http://" + [Regex]::Escape($Domain) + "/"), "/"
  if($f.Extension -ieq ".html"){
    $txt = [Regex]::Replace($txt,'<base\s+href=[^>]*>','<base href="/">',"IgnoreCase")
    if($txt -notmatch '<base\s+href="/"'){
      $txt = [Regex]::Replace($txt,"<head[^>]*>",'$0`n    <base href="/">',"IgnoreCase")
    }
  }
  if($txt -ne $old){ SaveText $f.FullName $txt; $rewrite++ }
}

LogLine "STEP 5 Verificatie"
$badBase = 0; $badScript = 0; $badStyle = 0; $badClose = 0; $badAbs = 0
$htmlFiles = Get-ChildItem -Path $RootDir -Filter *.html -Recurse
foreach($f in $htmlFiles){
  $txt = [IO.File]::ReadAllText($f.FullName,[Text.Encoding]::UTF8)
  if($txt -notmatch '<base\s+href="/"'){ $badBase++ }
  if($txt -notmatch "<script[\s>]"){ $badScript++ }
  if($txt -notmatch "<style[\s>]|<link[^>]+stylesheet"){ $badStyle++ }
  if($txt.TrimEnd() -notmatch "</html>\s*$"){ $badClose++ }
  if($txt -match ("https?://" + [Regex]::Escape($Domain) + "/")){ $badAbs++ }
}

$img = (Get-ChildItem -Path $RootDir -Recurse -Include *.jpg,*.jpeg,*.png,*.gif,*.svg,*.webp,*.ico).Count
$css = (Get-ChildItem -Path $RootDir -Recurse -Include *.css).Count
$js = (Get-ChildItem -Path $RootDir -Recurse -Include *.js).Count
$fonts = (Get-ChildItem -Path $RootDir -Recurse -Include *.woff,*.woff2,*.ttf,*.eot,*.otf).Count

RepLine "======================================================"
RepLine ("MIGRATIE RAPPORT - " + $Domain)
RepLine ("Gegenereerd: " + (Get-Date -Format "yyyy-MM-dd HH:mm:ss"))
RepLine "======================================================"
RepLine ""
RepLine ("HTML pagina's gemirrord: " + $created.Count)
RepLine ("Mislukte pagina-downloads: " + $pageFails.Count)
RepLine ("Assets gedownload: " + $downloaded.Count)
RepLine ("Mislukte asset-downloads: " + $assetFails.Count)
RepLine ("Hersteld via fallback: " + $recoveredFromFallback)
RepLine ("Afbeeldingen: " + $img)
RepLine ("CSS bestanden: " + $css)
RepLine ("JS bestanden: " + $js)
RepLine ("Fonts: " + $fonts)
RepLine ("Herschreven bestanden: " + $rewrite)
RepLine ("Verificatie base-fouten: " + $badBase)
RepLine ("Verificatie script-fouten: " + $badScript)
RepLine ("Verificatie style-fouten: " + $badStyle)
RepLine ("Verificatie html-sluitfouten: " + $badClose)
RepLine ("Verificatie absolute domein-URLs: " + $badAbs)
RepLine ""
RepLine "Resterende externe afhankelijkheden (scan):"
$deps = [Collections.Generic.HashSet[string]]::new()
foreach($f in $htmlFiles){
  $txt=[IO.File]::ReadAllText($f.FullName,[Text.Encoding]::UTF8)
  if($txt -match "fonts.googleapis.com"){ [void]$deps.Add("Google Fonts CSS") }
  if($txt -match "fonts.gstatic.com"){ [void]$deps.Add("Google Fonts Static") }
  if($txt -match "cdn.jsdelivr.net"){ [void]$deps.Add("jsDelivr") }
  if($txt -match "cdnjs.cloudflare.com"){ [void]$deps.Add("Cloudflare CDN") }
}
if($deps.Count -eq 0){ RepLine "- Geen gedetecteerd" } else { foreach($d in ($deps|Sort-Object)){ RepLine ("- " + $d) } }
RepLine ""
RepLine "Lokaal openen:"
RepLine "- VS Code Live Server op index.html"
RepLine ('- Of: cd "' + $RootDir + '"')
RepLine "- python -m http.server 8080"
RepLine "- Open: http://localhost:8080/"
RepLine ""
RepLine ("Log: " + $Log)
RepLine ("Report: " + $Report)
RepLine ("Pagina URL lijst: " + $PageFile)
RepLine ("HTML manifest: " + $HtmlManifest)
if(Test-Path $Failed){ RepLine ("Mislukte downloads: " + $Failed) }

LogLine "Klaar"
