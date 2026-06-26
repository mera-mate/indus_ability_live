$root = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
Get-ChildItem $root -Filter '*.html' | ForEach-Object {
  $c = [IO.File]::ReadAllText($_.FullName)
  $changed = $false

  if ($c -notmatch 'seo-onpage\.js') {
    if ($c -match '<script src="\./js/seo\.js" defer></script>') {
      $c = $c -replace '(<script src="\./js/seo\.js" defer></script>)', "`$1`n  <script src=`"./js/seo-onpage.js`" defer></script>"
    } else {
      $c = $c -replace '(<script src="js/seo\.js" defer></script>)', "`$1`n  <script src=`"js/seo-onpage.js`" defer></script>"
    }
    $changed = $true
  }

  $stripPatterns = @(
    '<meta name="description" content="[^"]*">\r?\n?\s*',
    '<meta name="keywords" content="[^"]*">\r?\n?\s*',
    '<meta property="og:[^"]+" content="[^"]*">\r?\n?\s*',
    '<meta name="twitter:[^"]+" content="[^"]*">\r?\n?\s*',
    '<link rel="canonical" href="[^"]*">\r?\n?\s*'
  )
  foreach ($pat in $stripPatterns) {
    $next = [regex]::Replace($c, $pat, '')
    if ($next -ne $c) {
      $c = $next
      $changed = $true
    }
  }

  if ($changed) {
    [IO.File]::WriteAllText($_.FullName, $c)
    Write-Host "updated:" $_.Name
  }
}
