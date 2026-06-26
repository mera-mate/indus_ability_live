# Indus Ability — Static HTML Site Generator
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = $root

function Get-Head($title, $description, $extraScripts = @(), $base = '.') {
@"
<!DOCTYPE html>
<html lang="en" data-base="$base">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>$title</title>
  <meta name="description" content="$description">
  <link rel="icon" href="$base/assets/favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['Poppins', 'system-ui', 'sans-serif'],
            sans: ['Inter', 'system-ui', 'sans-serif'],
          },
          colors: {
            background: '#F8FAFC',
            foreground: '#1E293B',
            surface: '#EEF3F9',
            card: '#FFFFFF',
            primary: { DEFAULT: '#0F4C81', foreground: '#FFFFFF', deep: '#0A3760' },
            secondary: { DEFAULT: '#E6EEF6', foreground: '#0F4C81' },
            muted: { DEFAULT: '#F1F5F9', foreground: '#64748B' },
            accent: { DEFAULT: '#F6A623', foreground: '#1E293B' },
            teal: { DEFAULT: '#3AB7A5', foreground: '#06302B' },
            destructive: { DEFAULT: '#DC2626', foreground: '#FFFFFF' },
            border: '#E2E8F0',
            input: '#E2E8F0',
            ring: '#0F4C81',
          },
          borderRadius: { lg: '0.875rem', xl: 'calc(0.875rem + 4px)', '2xl': 'calc(0.875rem + 8px)' },
        },
      },
    };
  </script>
  <link rel="stylesheet" href="$base/css/styles.css">
  <script src="$base/js/icons.js" defer></script>
  <script src="$base/js/faqs-data.js" defer></script>
  $($extraScripts | ForEach-Object { "<script src=`"$base/js/$_`" defer></script>" }) | Out-String
  <script src="$base/js/main.js" defer></script>
</head>
"@
}

function Get-ShellStart($sticky = $false) {
  $stickyDiv = if ($sticky) { '<div id="sticky-cta"></div>' } else { '' }
@"
<body class="min-h-screen bg-background">
  <div id="site-header"></div>
  <main>
"@
}

function Get-ShellEnd($sticky = $false) {
  $stickyDiv = if ($sticky) { '<div id="sticky-cta"></div>' } else { '' }
@"
  </main>
  <div id="site-footer"></div>
  $stickyDiv
</body>
</html>
"@
}

# Write index.html - homepage content from React source
$indexBody = @'
        <section class="relative overflow-hidden isolate">
          <div class="absolute inset-0">
            <img src="assets/sda-hero.jpg" alt="Modern accessible Australian SDA home" width="1920" height="1080" class="w-full h-full object-cover" />
            <div class="absolute inset-0 hero-overlay"></div>
          </div>
          <div class="container-x relative grid lg:grid-cols-2 gap-12 items-center py-20 md:py-28 lg:py-36">
            <div class="reveal">
              <span class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold text-white tracking-widest backdrop-blur-sm">REGISTERED NDIS SDA PROVIDER</span>
              <h1 class="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">Finding the right SDA home <span class="text-accent">should feel simple.</span></h1>
              <p class="mt-6 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">Indus Ability helps NDIS participants find purpose-built <strong class="text-white">Specialist Disability Accommodation</strong> designed for independence, comfort, safety and long-term wellbeing.</p>
              <div class="mt-8 flex flex-wrap gap-3">
                <a href="sda-properties.html" class="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-elegant hover:-translate-y-0.5 transition">Find Available Homes →</a>
                <a href="contact.html" class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/30 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition backdrop-blur-sm">Speak With Our Team</a>
              </div>
              <div class="mt-10 grid grid-cols-3 gap-6 max-w-md border-t border-white/15 pt-6">
                <div><div class="text-2xl md:text-3xl font-bold text-white">NDIS</div><div class="text-xs text-white/70 mt-1">Registered</div></div>
                <div><div class="text-2xl md:text-3xl font-bold text-white">4</div><div class="text-xs text-white/70 mt-1">Design Categories</div></div>
                <div><div class="text-2xl md:text-3xl font-bold text-white">AU-wide</div><div class="text-xs text-white/70 mt-1">Servicing</div></div>
              </div>
            </div>
          </div>
        </section>
        <section class="bg-surface border-b border-border">
          <div class="container-x py-6 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            <div><div class="text-sm font-bold text-foreground">NDIS Registered</div><div class="text-xs text-muted-foreground mt-1">SDA Provider</div></div>
            <div><div class="text-sm font-bold text-foreground">Participant Focused</div><div class="text-xs text-muted-foreground mt-1">Person-centred matching</div></div>
            <div><div class="text-sm font-bold text-foreground">Australia-Wide</div><div class="text-xs text-muted-foreground mt-1">Network across 5 states</div></div>
            <div><div class="text-sm font-bold text-foreground">SDA Specialists</div><div class="text-xs text-muted-foreground mt-1">Purpose-built only</div></div>
            <div><div class="text-sm font-bold text-foreground">Experienced Team</div><div class="text-xs text-muted-foreground mt-1">10+ years in housing</div></div>
          </div>
        </section>
'@

# Generate minimal pages first, then expand
$pages = @{
  '404.html' = @{
    title = 'Page not found — Indus Ability'
    desc = 'Page not found'
    body = @'
        <div class="flex min-h-[70vh] items-center justify-center px-4">
          <div class="max-w-md text-center">
            <h1 class="text-7xl font-bold text-foreground">404</h1>
            <h2 class="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
            <p class="mt-2 text-sm text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
            <div class="mt-6"><a href="index.html" class="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Go home</a></div>
          </div>
        </div>
'@
  }
}

foreach ($file in $pages.Keys) {
  $p = $pages[$file]
  $html = (Get-Head $p.title $p.desc) + (Get-ShellStart) + $p.body + (Get-ShellEnd)
  Set-Content (Join-Path $out $file) -Value $html -Encoding UTF8
  Write-Host "Wrote $file"
}

Write-Host "Build complete. Run full page generation from index.html template next."
