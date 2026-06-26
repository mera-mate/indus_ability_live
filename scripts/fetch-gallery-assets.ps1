$base = 'https://indusability.lovable.app'
$dest = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site\assets'
$pages = @('/resources', '/sda-properties', '/sda-housing')
$paths = @{}
foreach ($page in $pages) {
  try {
    $html = (Invoke-WebRequest -Uri ($base + $page) -UseBasicParsing).Content
    [regex]::Matches($html, '/assets/[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp)') | ForEach-Object {
      $paths[$_.Value] = $true
    }
  } catch { Write-Warning "Failed $page" }
}
Write-Host "Found $($paths.Count) unique assets"
foreach ($p in ($paths.Keys | Sort-Object)) {
  $file = Split-Path $p -Leaf
  $out = Join-Path $dest $file
  try {
    Invoke-WebRequest -Uri ($base + $p) -OutFile $out -UseBasicParsing
    Write-Host "saved $file"
  } catch { Write-Warning "Failed $file" }
}

# Copy hashed names to friendly names when pattern matches
$aliases = @{
  'property-kitchen' = 'property-kitchen.jpg'
  'property-living' = 'property-living.jpg'
  'property-bedroom' = 'property-bedroom.jpg'
  'property-bathroom' = 'property-bathroom2.jpg'
  'property-exterior' = 'property-exterior.jpg'
  'property-floorplan' = 'property-floorplan.jpg'
}
Get-ChildItem $dest -Filter '*.jpg' | ForEach-Object {
  foreach ($key in $aliases.Keys) {
    if ($_.Name -like "$key-*" -and $_.Name -ne $aliases[$key]) {
      Copy-Item $_.FullName (Join-Path $dest $aliases[$key]) -Force
      Write-Host "aliased $($_.Name) -> $($aliases[$key])"
    }
  }
}
