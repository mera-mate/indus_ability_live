$root = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
Get-ChildItem $root -Filter '*.html' -Recurse | ForEach-Object {
  if ($_.Name -eq 'contact.html') { return }
  $c = [IO.File]::ReadAllText($_.FullName)
  $changed = $false
  if ($c -notmatch 'seo-config\.js') {
    $c = $c -replace '(<script src="[^"]*icons\.js" defer></script>)', "`$1`n  <script src=`"js/seo-config.js`" defer></script>`n  <script src=`"js/seo.js`" defer></script>"
    if ($c -notmatch 'seo-config\.js' -and $c -match '<script src="\./js/icons\.js"') {
      $c = $c -replace '(<script src="\./js/icons\.js" defer></script>)', "`$1`n  <script src=`"./js/seo-config.js`" defer></script>`n  <script src=`"./js/seo.js`" defer></script>"
    }
    $changed = $true
  }
  if ($c -match '<html lang="en"') {
    $c = $c -replace '<html lang="en"', '<html lang="en-AU"'
    $changed = $true
  }
  if ($changed) {
    [IO.File]::WriteAllText($_.FullName, $c)
    Write-Host "seo:" $_.Name
  }
}
