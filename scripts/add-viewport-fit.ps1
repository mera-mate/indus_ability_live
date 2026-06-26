$dir = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
Get-ChildItem $dir -Filter '*.html' | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  if ($c -match 'viewport-fit=cover') { return }
  if ($c -match 'width=device-width, initial-scale=1') {
    $c = $c -replace 'width=device-width, initial-scale=1', 'width=device-width, initial-scale=1, viewport-fit=cover'
    Set-Content $_.FullName $c -Encoding UTF8 -NoNewline
    Write-Host 'viewport:' $_.Name
  }
}
