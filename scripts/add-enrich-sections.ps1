$root = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
Get-ChildItem $root -Filter '*.html' -Recurse | ForEach-Object {
  $c = [IO.File]::ReadAllText($_.FullName)
  $changed = $false
  if ($c -notmatch 'enrich-content\.js') {
    if ($c -match '<script src="(\./)?js/seo\.js" defer></script>') {
      $c = $c -replace '(<script src="(\./)?js/seo\.js" defer></script>)', "`$1`n  <script src=`"`$2js/enrich-content.js`" defer></script>"
    } elseif ($c -match '<script src="(\./)?js/faqs-data\.js" defer></script>') {
      $c = $c -replace '(<script src="(\./)?js/faqs-data\.js" defer></script>)', "  <script src=`"`$1js/enrich-content.js`" defer></script>`n`$1"
    }
    $changed = $true
  }
  if ($c -notmatch 'id="enriched-sections"' -and $c -match 'data-faq=') {
    $c = $c -replace '(\s*)(<div data-faq=)', "`$1<div id=`"enriched-sections`"></div>`$1`$2"
    $changed = $true
  }
  if ($changed) {
    [IO.File]::WriteAllText($_.FullName, $c)
    Write-Host "enriched:" $_.Name
  }
}
