$root = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
$slugByFile = @{
  'for-providers.html' = 'for-providers'
  'our-process.html' = 'our-process'
  'our-impact.html' = 'our-impact'
  'news.html' = 'news'
  'locations.html' = 'locations'
  '404.html' = 'home'
  'property-template.html' = 'property'
  'property-banksia-house-brisbane-north.html' = 'property'
  'property-coastal-townhouse-adelaide.html' = 'property'
  'property-horizon-villa-melbourne-west.html' = 'property'
  'property-parkview-apartments-parramatta.html' = 'property'
  'property-riverside-residence-perth.html' = 'property'
  'property-sunrise-villas-gold-coast.html' = 'property'
}
foreach ($entry in $slugByFile.GetEnumerator()) {
  $path = Join-Path $root $entry.Key
  if (-not (Test-Path $path)) { continue }
  $c = [IO.File]::ReadAllText($path)
  if ($c -match 'data-faq=') { continue }
  $slug = $entry.Value
  $c = $c -replace '(\r?\n)(\s*)</main>', "`$1    <div data-faq=`"$slug`"></div>`$1`$2</main>"
  if ($entry.Key -eq '404.html' -and $c -notmatch 'faqs-data\.js') {
    $c = $c -replace '(<script src="js/icons\.js" defer></script>)', "`$1`n  <script src=`"js/faqs-data.js`" defer></script>"
  }
  [IO.File]::WriteAllText($path, $c)
  Write-Host "added FAQ:" $entry.Key "->" $slug
}
