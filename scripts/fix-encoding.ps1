$root = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'
$fixes = @{
  'Â·' = [char]0x00B7
  'â€"' = [char]0x2014
  'â€™' = [char]0x2019
  'â€œ' = [char]0x201C
  'â€' = [char]0x201D
  'â€¦' = [char]0x2026
}
Get-ChildItem $root -Include *.html,*.js -Recurse | ForEach-Object {
  $c = [IO.File]::ReadAllText($_.FullName)
  $n = $c
  foreach ($k in $fixes.Keys) { $n = $n.Replace($k, $fixes[$k]) }
  if ($n -ne $c) {
    [IO.File]::WriteAllText($_.FullName, $n)
    Write-Host "fixed:" $_.Name
  }
}
