$path = "C:\Users\31621\Desktop\TravelAgency\01-analyze.ps1"
$lines = Get-Content -Path $path -Encoding UTF8
foreach ($ln in 73,85) {
  $s = $lines[$ln-1]
  Write-Host ('Line ' + $ln + ': ' + $s)
  for ($i=0; $i -lt $s.Length; $i++) {
    $c = [int][char]$s[$i]
    Write-Host ("  {0,2}: {1,3} '{2}'" -f $i,$c,$s[$i])
  }
}
