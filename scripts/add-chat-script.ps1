$dir = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
Get-ChildItem $dir -Filter '*.html' | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  if ($c -match 'chat-assistant\.js') { return }
  if ($c -match 'js/faqs-data\.js') {
    $c = $c -replace '(<script src="[^"]*faqs-data\.js" defer></script>)', "`$1`n  <script src=`"js/chat-assistant.js`" defer></script>"
  } elseif ($c -match 'js/main\.js') {
    $c = $c -replace '(<script src="[^"]*main\.js" defer></script>)', "  <script src=`"js/chat-assistant.js`" defer></script>`n  `$1"
  } else { return }
  Set-Content $_.FullName $c -Encoding UTF8 -NoNewline
  Write-Host "chat:" $_.Name
}
