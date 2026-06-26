$dir = 'C:\Users\Suraj\Downloads\Indus Ability Hub\static-site'

# Email replacements (display + mailto)
$replacements = @{
  'sda@indusability.com.au' = 'Info@indusability.com'
  'mailto:sda@indusability.com.au' = 'mailto:info@indusability.com'
  'vic@indusability.com.au' = 'Info@indusability.com'
  'mailto:vic@indusability.com.au' = 'mailto:info@indusability.com'
  'nsw@indusability.com.au' = 'Info@indusability.com'
  'mailto:nsw@indusability.com.au' = 'mailto:info@indusability.com'
  'qld@indusability.com.au' = 'Info@indusability.com'
  'mailto:qld@indusability.com.au' = 'mailto:info@indusability.com'
  'sa@indusability.com.au' = 'Info@indusability.com'
  'mailto:sa@indusability.com.au' = 'mailto:info@indusability.com'
  'wa@indusability.com.au' = 'Info@indusability.com'
  'mailto:wa@indusability.com.au' = 'mailto:info@indusability.com'
  'referrals@indusability.com.au' = 'Info@indusability.com'
  'mailto:referrals@indusability.com.au' = 'mailto:info@indusability.com'
}

Get-ChildItem $dir -Recurse -Include '*.html','*.js','*.xml' | ForEach-Object {
  if ($_.FullName -match '\\scripts\\') { return }
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  $orig = $c
  foreach ($key in $replacements.Keys) {
    $c = $c.Replace($key, $replacements[$key])
  }
  if ($c -ne $orig) {
    Set-Content $_.FullName $c -Encoding UTF8 -NoNewline
    Write-Host 'email:' $_.Name
  }
}

# Inject site-config.js + form-handler.js before main.js on all HTML pages
Get-ChildItem $dir -Filter '*.html' | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  if ($c -match 'form-handler\.js') { return }
  if ($c -match 'js/main\.js') {
    if ($c -notmatch 'site-config\.js') {
      $c = $c -replace '(<script src="[^"]*main\.js" defer></script>)', "  <script src=`"js/site-config.js`" defer></script>`n  <script src=`"js/form-handler.js`" defer></script>`n  `$1"
    } else {
      $c = $c -replace '(<script src="[^"]*main\.js" defer></script>)', "  <script src=`"js/form-handler.js`" defer></script>`n  `$1"
    }
    Set-Content $_.FullName $c -Encoding UTF8 -NoNewline
    Write-Host 'scripts:' $_.Name
  }
}

# Add data-form-type to key forms
$formUpdates = @{
  'contact.html' = @{
    old = '<form class="p-6 sm:p-8 md:p-10 form-panel-compact" data-success="#form-success"'
    new = '<form class="p-6 sm:p-8 md:p-10 form-panel-compact" data-form-type="SDA Enquiry" data-success="#form-success"'
  }
  'support-coordinators.html' = @{
    old = '<form class="p-6 sm:p-8 md:p-10 space-y-5 form-panel-compact" data-success="#referral-success"'
    new = '<form class="p-6 sm:p-8 md:p-10 space-y-5 form-panel-compact" data-form-type="Coordinator Referral" data-success="#referral-success"'
  }
}

foreach ($file in $formUpdates.Keys) {
  $path = Join-Path $dir $file
  if (-not (Test-Path $path)) { continue }
  $c = Get-Content $path -Raw -Encoding UTF8
  $u = $formUpdates[$file]
  if ($c -match [regex]::Escape($u.old) -and $c -notmatch 'data-form-type') {
    $c = $c.Replace($u.old, $u.new)
    Set-Content $path $c -Encoding UTF8 -NoNewline
    Write-Host 'form-type:' $file
  }
}

# Property enquiry forms
Get-ChildItem $dir -Filter 'property-*.html' | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  if ($c -match 'data-form-type="Property Enquiry"') { return }
  $c = $c -replace '<form data-success="#enquiry-success"', '<form data-form-type="Property Enquiry" data-success="#enquiry-success"'
  Set-Content $_.FullName $c -Encoding UTF8 -NoNewline
  Write-Host 'property-form:' $_.Name
}

if (Test-Path (Join-Path $dir 'property-template.html')) {
  $c = Get-Content (Join-Path $dir 'property-template.html') -Raw -Encoding UTF8
  if ($c -notmatch 'data-form-type="Property Enquiry"') {
    $c = $c -replace '<form data-success="#enquiry-success"', '<form data-form-type="Property Enquiry" data-success="#enquiry-success"'
    Set-Content (Join-Path $dir 'property-template.html') $c -Encoding UTF8 -NoNewline
    Write-Host 'property-form: property-template.html'
  }
}
