$base = 'https://indusability.lovable.app'
$dest = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site\assets'
$pages = @('/', '/about', '/contact', '/sda-housing', '/sda-properties', '/participants', '/support-coordinators', '/resources', '/sda-explained', '/eligibility', '/families-carers', '/news', '/our-impact', '/our-process', '/locations', '/property/horizon-villa-melbourne-west')
$paths = @{}
foreach ($page in $pages) {
  try {
    $html = (Invoke-WebRequest -Uri ($base + $page) -UseBasicParsing).Content
    [regex]::Matches($html, '/assets/[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp)') | ForEach-Object {
      $paths[$_.Value] = $true
    }
  } catch { Write-Warning "Failed $page" }
}
$map = @{
  'sda-hero-CHCTttz9.jpg' = 'sda-hero.jpg'
  'sda-interior-C5nxJu-Q.jpg' = 'sda-interior.jpg'
  'sda-bathroom-DoHXwVZn.jpg' = 'sda-bathroom.jpg'
  'lifestyle-participant-yjt-Q7Ih.jpg' = 'lifestyle-participant.jpg'
  'lifestyle-support-ByWFaQ8D.jpg' = 'lifestyle-support.jpg'
  'lifestyle-community-zk9L55O9.jpg' = 'lifestyle-community.jpg'
  'lifestyle-smarthome-n_KgPo7K.jpg' = 'lifestyle-smarthome.jpg'
  'prop-horizon-DToGX9SD.jpg' = 'prop-horizon.jpg'
  'prop-parkview-F5BFKuj9.jpg' = 'prop-parkview.jpg'
  'prop-banksia-CAQ2G6TN.jpg' = 'prop-banksia.jpg'
  'prop-coastal-Cd2HGvSN.jpg' = 'prop-coastal.jpg'
  'prop-riverside-DVwiYASN.jpg' = 'prop-riverside.jpg'
  'prop-sunrise-CTIslXBF.jpg' = 'prop-sunrise.jpg'
  'logo-CL7-ZMJy.png' = 'logo.png'
  'property-kitchen-Dx8vQZ2m.jpg' = 'property-kitchen.jpg'
  'property-living-Bk9mNp4r.jpg' = 'property-living.jpg'
  'property-bedroom-Hj3kLm8s.jpg' = 'property-bedroom.jpg'
  'property-bathroom2-Wq5nRt7u.jpg' = 'property-bathroom2.jpg'
  'property-exterior-Pv2cXy6z.jpg' = 'property-exterior.jpg'
  'property-floorplan-Fn4dAb1w.jpg' = 'property-floorplan.jpg'
}
foreach ($p in $paths.Keys) {
  $file = Split-Path $p -Leaf
  $outName = if ($map.ContainsKey($file)) { $map[$file] } else { $file }
  $out = Join-Path $dest $outName
  Invoke-WebRequest -Uri ($base + $p) -OutFile $out -UseBasicParsing
  Write-Host "saved $outName"
}
