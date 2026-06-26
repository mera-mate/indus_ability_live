$root = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
Get-ChildItem $root -Filter '*.html' -Recurse | ForEach-Object {
  $c = [IO.File]::ReadAllText($_.FullName)
  if ($c -match 'id="site-footer"' -and $c -notmatch 'id="sticky-cta"') {
    $n = $c -replace '(<div id="site-footer"></div>\s*)(</body>)', "`$1  <div id=`"sticky-cta`"></div>`n`$2"
    if ($n -ne $c) {
      [IO.File]::WriteAllText($_.FullName, $n)
      Write-Host "sticky-cta:" $_.Name
    }
  }
}
