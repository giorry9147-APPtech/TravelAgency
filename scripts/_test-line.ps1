$pCss1 = 'stylesheet[^>]+href="([^"]+)"'
Write-Host "pCss1 = $pCss1"
$pCss2 = 'href="([^"]+\.css)"'
Write-Host "pCss2 = $pCss2"
$pJs = 'src="([^"]+\.js[^"]*)"'
Write-Host "pJs = $pJs"
