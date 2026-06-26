$root = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
$display = '0493 902 505'
$tel = 'tel:+61493902505'
$wa = '61493902505'
$e164 = '+61493902505'
$e164Schema = '+61-493-902-505'

$replacements = @(
  @{ Old = 'tel:+611300463872'; New = $tel },
  @{ Old = 'tel:+611300000000'; New = $tel },
  @{ Old = 'https://wa.me/611300463872'; New = "https://wa.me/$wa" },
  @{ Old = '1300 INDUS A'; New = $display },
  @{ Old = '1300 463 872'; New = $display },
  @{ Old = '+61-1300-463872'; New = $e164Schema },
  @{ Old = 'tel:0380001300'; New = $tel },
  @{ Old = 'tel:0280001300'; New = $tel },
  @{ Old = 'tel:0730001300'; New = $tel },
  @{ Old = 'tel:0870001300'; New = $tel },
  @{ Old = 'tel:0860001300'; New = $tel },
  @{ Old = '03 8000 1300'; New = $display },
  @{ Old = '02 8000 1300'; New = $display },
  @{ Old = '07 3000 1300'; New = $display },
  @{ Old = '08 7000 1300'; New = $display },
  @{ Old = '08 6000 1300'; New = $display }
)

Get-ChildItem $root -Include '*.html','*.js' -Recurse | Where-Object {
  $_.FullName -notmatch '\\scripts\\' -and $_.Name -ne 'site-config.js' -and $_.Name -ne 'seo-config.js'
} | ForEach-Object {
  $c = [IO.File]::ReadAllText($_.FullName)
  $orig = $c
  foreach ($r in $replacements) {
    $c = $c.Replace($r.Old, $r.New)
  }
  if ($c -ne $orig) {
    [IO.File]::WriteAllText($_.FullName, $c)
    Write-Host "updated:" $_.Name
  }
}

# seo-config.js (separate fields)
$seoPath = Join-Path $root 'js\seo-config.js'
$seo = [IO.File]::ReadAllText($seoPath)
$seo = $seo.Replace("phone: '+61-1300-463872'", "phone: '$e164Schema'")
$seo = $seo.Replace("phoneDisplay: '1300 INDUS A'", "phoneDisplay: '$display'")
$seo = $seo.Replace('Call 1300 INDUS A or email', "Call $display or email")
[IO.File]::WriteAllText($seoPath, $seo)
Write-Host 'updated: seo-config.js'
