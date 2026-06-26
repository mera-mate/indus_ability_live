/* eslint-disable no-unused-vars */
const ENRICH_IMAGES = {
  hero: 'assets/sda-hero.jpg',
  interior: 'assets/sda-interior.jpg',
  bathroom: 'assets/sda-bathroom.jpg',
  participant: 'assets/lifestyle-participant.jpg',
  support: 'assets/lifestyle-support.jpg',
  community: 'assets/lifestyle-community.jpg',
  smarthome: 'assets/lifestyle-smarthome.jpg',
  propHorizon: 'assets/prop-horizon.jpg',
  propParkview: 'assets/prop-parkview.jpg',
  propBanksia: 'assets/prop-banksia.jpg',
  propCoastal: 'assets/prop-coastal.jpg',
  propRiverside: 'assets/prop-riverside.jpg',
  propSunrise: 'assets/prop-sunrise.jpg',
  kitchen: 'assets/property-kitchen.jpg',
  living: 'assets/property-living.jpg',
  bedroom: 'assets/property-bedroom.jpg',
};

function enrichPageKey() {
  const p = window.location.pathname.split('/').pop() || 'index.html';
  return p === '' ? 'index.html' : p;
}

function renderEnrichedContent() {
  const el = document.getElementById('enriched-sections');
  if (!el) return;
  const key = enrichPageKey();
  let html = ENRICHMENTS[key];
  if (!html && key.startsWith('property-') && typeof getProperty === 'function') {
    const slug = key.replace(/^property-/, '').replace(/\.html$/, '');
    html = renderPropertyEnrichment(slug);
  }
  const skipGallery = new Set(['index.html', 'resources.html', 'sda-properties.html']);
  let output = html || '';
  if (!skipGallery.has(key)) output += globalImageGalleryDefault(key);
  if (!output) return;
  el.innerHTML = output;
  if (typeof initReveal === 'function') initReveal();
}

function globalImageGalleryDefault(pageKey) {
  const sets = [
    [ENRICH_IMAGES.hero, ENRICH_IMAGES.kitchen, ENRICH_IMAGES.bathroom, ENRICH_IMAGES.bedroom, ENRICH_IMAGES.living, ENRICH_IMAGES.participant],
    [ENRICH_IMAGES.propHorizon, ENRICH_IMAGES.propParkview, ENRICH_IMAGES.interior, ENRICH_IMAGES.support, ENRICH_IMAGES.community, ENRICH_IMAGES.smarthome],
    [ENRICH_IMAGES.propCoastal, ENRICH_IMAGES.propRiverside, ENRICH_IMAGES.propSunrise, ENRICH_IMAGES.bathroom, ENRICH_IMAGES.participant, ENRICH_IMAGES.hero],
    [ENRICH_IMAGES.propBanksia, ENRICH_IMAGES.community, ENRICH_IMAGES.kitchen, ENRICH_IMAGES.living, ENRICH_IMAGES.interior, ENRICH_IMAGES.support],
  ];
  const idx = pageKey.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % sets.length;
  const labels = ['Exterior', 'Kitchen', 'Bathroom', 'Bedroom', 'Living', 'Community'];
  const imgs = sets[idx];
  return `
    <section class="py-16 md:py-20 bg-background border-t border-border">
      <div class="container-x">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-8 reveal">
          <div>
            <span class="text-xs font-bold tracking-[0.2em] text-accent">IN PICTURES</span>
            <h2 class="mt-2 text-2xl md:text-3xl font-bold">Purpose-built SDA — designed for real life.</h2>
          </div>
          <a href="sda-properties.html" class="text-sm font-bold text-primary hover:underline">View all properties →</a>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          ${imgs.map((src, i) => `
          <figure class="reveal group rounded-xl overflow-hidden border border-border shadow-card hover:shadow-elegant transition" ${i ? `data-delay="${i * 40}"` : ''}>
            <img src="${src}" alt="${labels[i]} in an Indus Ability SDA home" loading="lazy" class="aspect-[4/5] w-full object-cover group-hover:scale-105 transition duration-500" />
            <figcaption class="p-2.5 bg-card text-[10px] font-bold tracking-wider text-muted-foreground uppercase text-center">${labels[i]}</figcaption>
          </figure>`).join('')}
        </div>
      </div>
    </section>`;
}

function renderPropertyEnrichment(slug) {
  const p = getProperty(slug);
  if (!p) return '';
  const hero = p.gallery?.[0]?.src || ENRICH_IMAGES.interior;
  const imgs = (p.gallery || []).slice(0, 4);
  const nearby = (p.nearby || []).slice(0, 4);
  return `
    <section class="py-20 md:py-28 bg-surface border-t border-border">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-start">
        <div class="reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">DEEP DIVE</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Why ${p.name} works for ${p.category}.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">${p.description?.[0] || p.shortDescription || ''}</p>
          <p class="mt-4 text-muted-foreground leading-relaxed">${p.description?.[1] || ''}</p>
          <ul class="mt-6 space-y-2 text-sm">
            ${(p.highlights || []).slice(0, 5).map((h) => `<li class="flex gap-3"><span class="text-accent font-bold">✓</span><span>${h}</span></li>`).join('')}
          </ul>
        </div>
        <div class="reveal" data-delay="100">
          <img src="${hero}" alt="${p.name} — ${p.category} SDA in ${p.suburb}" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">INSIDE THE HOME</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Every room designed for daily life.</h2>
        </div>
        <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${imgs.map((g, i) => `
          <figure class="reveal rounded-2xl overflow-hidden border border-border group" ${i ? `data-delay="${i * 60}"` : ''}>
            <img src="${g.src}" alt="${g.alt}" loading="lazy" class="aspect-[4/5] w-full object-cover group-hover:scale-105 transition duration-500" />
            <figcaption class="p-4 bg-card text-sm font-semibold">${g.caption || g.alt}</figcaption>
          </figure>`).join('')}
        </div>
      </div>
    </section>
    ${nearby.length ? `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">LOCATION</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Connected to ${p.suburb} &amp; beyond.</h2>
          <p class="mt-4 text-muted-foreground leading-relaxed">A great SDA home sits in a neighbourhood that supports health, community and independence — not just a compliant building on a quiet street.</p>
        </div>
        <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${nearby.map((n, i) => `
          <div class="reveal rounded-2xl bg-card border border-border p-5" ${i ? `data-delay="${i * 50}"` : ''}>
            <div class="text-xs font-bold text-accent">Nearby</div>
            <h3 class="mt-2 font-bold">${n.name || n.title}</h3>
            <p class="mt-1 text-sm text-muted-foreground">${n.distance || n.detail || ''}</p>
          </div>`).join('')}
        </div>
      </div>
    </section>` : ''}`;
}

const ENRICHMENTS = {
  'about.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <img src="${ENRICH_IMAGES.bathroom}" alt="Roll-in shower and accessible bathroom in an Indus Ability SDA home" width="800" height="600" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
        <div class="reveal" data-delay="100">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">OUR APPROACH</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Built with participants, not just for them.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">Every Indus Ability home starts with listening — to participants, families, OTs and support coordinators. We co-design layouts, technology and finishes so the dwelling supports real daily life: cooking, hosting, resting safely and getting out the door easily.</p>
          <ul class="mt-6 space-y-3 text-sm">
            <li class="flex gap-3"><span class="text-accent font-bold">✓</span><span>Independent SDA assessor certification on every dwelling</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">✓</span><span>NDIS Quality &amp; Safeguards Commission registered</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">✓</span><span>Long-term tenancy management — not just handover</span></li>
          </ul>
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">LIFE IN OUR HOMES</span>
          <h2 class="mt-3 text-3xl md:text-5xl font-bold">More than housing — a home life that works.</h2>
        </div>
        <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <figure class="reveal group rounded-2xl overflow-hidden border border-border shadow-card">
            <img src="${ENRICH_IMAGES.participant}" alt="Participant cooking independently in an accessible SDA kitchen" loading="lazy" class="aspect-[4/5] w-full object-cover group-hover:scale-105 transition duration-500" />
            <figcaption class="p-4 bg-card text-sm font-semibold">Independence in the kitchen</figcaption>
          </figure>
          <figure class="reveal group rounded-2xl overflow-hidden border border-border shadow-card" data-delay="60">
            <img src="${ENRICH_IMAGES.support}" alt="Trusted daily support in a Specialist Disability Accommodation home" loading="lazy" class="aspect-[4/5] w-full object-cover group-hover:scale-105 transition duration-500" />
            <figcaption class="p-4 bg-card text-sm font-semibold">Trusted daily support</figcaption>
          </figure>
          <figure class="reveal group rounded-2xl overflow-hidden border border-border shadow-card" data-delay="120">
            <img src="${ENRICH_IMAGES.community}" alt="Friends and community in an accessible SDA living space" loading="lazy" class="aspect-[4/5] w-full object-cover group-hover:scale-105 transition duration-500" />
            <figcaption class="p-4 bg-card text-sm font-semibold">Friends &amp; community</figcaption>
          </figure>
          <figure class="reveal group rounded-2xl overflow-hidden border border-border shadow-card" data-delay="180">
            <img src="${ENRICH_IMAGES.smarthome}" alt="Smart accessible bedroom with assistive technology" loading="lazy" class="aspect-[4/5] w-full object-cover group-hover:scale-105 transition duration-500" />
            <figcaption class="p-4 bg-card text-sm font-semibold">Smart, accessible bedrooms</figcaption>
          </figure>
        </div>
      </div>
    </section>`,

  'sda-explained.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">WHO IS SDA FOR?</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Eligibility in plain language.</h2>
          <p class="mt-4 text-muted-foreground leading-relaxed">SDA is for NDIS participants with extreme functional impairment or very high support needs where standard housing — even with modifications — cannot meet their needs safely or sustainably.</p>
        </div>
        <div class="mt-12 grid md:grid-cols-3 gap-6">
          <div class="reveal rounded-2xl bg-card border border-border p-6">
            <img src="${ENRICH_IMAGES.participant}" alt="" loading="lazy" class="rounded-xl aspect-video w-full object-cover mb-5" />
            <h3 class="font-bold text-lg">Participants</h3>
            <p class="mt-2 text-sm text-muted-foreground">People with SDA funding in their plan seeking a purpose-built home matched to their design category and location preferences.</p>
          </div>
          <div class="reveal rounded-2xl bg-card border border-border p-6" data-delay="80">
            <img src="${ENRICH_IMAGES.support}" alt="" loading="lazy" class="rounded-xl aspect-video w-full object-cover mb-5" />
            <h3 class="font-bold text-lg">Families &amp; carers</h3>
            <p class="mt-2 text-sm text-muted-foreground">Planning a transition from the family home with confidence that the building supports safety, dignity and long-term independence.</p>
          </div>
          <div class="reveal rounded-2xl bg-card border border-border p-6" data-delay="160">
            <img src="${ENRICH_IMAGES.community}" alt="" loading="lazy" class="rounded-xl aspect-video w-full object-cover mb-5" />
            <h3 class="font-bold text-lg">Support coordinators</h3>
            <p class="mt-2 text-sm text-muted-foreground">Referring participants who need certified SDA stock in well-located suburbs with transparent vacancy information.</p>
          </div>
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">IN PICTURES</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">What SDA looks like in real homes.</h2>
        </div>
        <div class="mt-12 grid md:grid-cols-2 gap-6">
          <div class="reveal rounded-2xl overflow-hidden border border-border group">
            <img src="${ENRICH_IMAGES.kitchen}" alt="Universal design kitchen in a Fully Accessible SDA home" loading="lazy" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition duration-700" />
            <div class="p-6 bg-card"><h3 class="font-bold">Accessible kitchens</h3><p class="mt-2 text-sm text-muted-foreground">Lowered benches, knee clearance, lever taps and reachable appliances — designed for independence, not just compliance.</p></div>
          </div>
          <div class="reveal rounded-2xl overflow-hidden border border-border group" data-delay="80">
            <img src="${ENRICH_IMAGES.bathroom}" alt="Accessible roll-in shower bathroom" loading="lazy" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition duration-700" />
            <div class="p-6 bg-card"><h3 class="font-bold">Dignified bathrooms</h3><p class="mt-2 text-sm text-muted-foreground">Roll-in showers, height-adjustable basins, grab rails and anti-slip wet areas — ensuite per resident where shared.</p></div>
          </div>
          <div class="reveal rounded-2xl overflow-hidden border border-border group" data-delay="120">
            <img src="${ENRICH_IMAGES.living}" alt="Open plan accessible living area" loading="lazy" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition duration-700" />
            <div class="p-6 bg-card"><h3 class="font-bold">Open-plan living</h3><p class="mt-2 text-sm text-muted-foreground">Wide circulation, clear sightlines and level access from living to outdoor areas for wheelchairs and mobility aids.</p></div>
          </div>
          <div class="reveal rounded-2xl overflow-hidden border border-border group" data-delay="160">
            <img src="${ENRICH_IMAGES.bedroom}" alt="Bedroom with ceiling hoist provision" loading="lazy" class="w-full aspect-[16/10] object-cover group-hover:scale-105 transition duration-700" />
            <div class="p-6 bg-card"><h3 class="font-bold">High Physical Support bedrooms</h3><p class="mt-2 text-sm text-muted-foreground">Structural hoist tracks, smart controls, nurse-call points and space for hospital-grade adjustable beds.</p></div>
          </div>
        </div>
      </div>
    </section>`,

  'sda-housing.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x">
        <div class="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div class="reveal">
            <span class="text-xs font-bold tracking-[0.2em] text-accent">THE STANDARD</span>
            <h2 class="mt-3 text-3xl md:text-4xl font-bold">Every home certified to the NDIS SDA Design Standard.</h2>
            <p class="mt-5 text-muted-foreground leading-relaxed">Before a dwelling can receive SDA payments, an independent assessor certifies it against national requirements for structure, accessibility, location and amenity. Indus Ability goes further on light, acoustics, garden access and assistive-technology readiness.</p>
            <p class="mt-4 text-muted-foreground leading-relaxed">We enrol each home with the NDIA in the correct design category — High Physical Support, Fully Accessible, Improved Liveability or Robust — so participants know exactly what they are moving into.</p>
          </div>
          <div class="reveal" data-delay="100">
            <img src="${ENRICH_IMAGES.bathroom}" alt="NDIS-certified accessible SDA bathroom" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
          </div>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <article class="reveal relative rounded-2xl overflow-hidden border border-border min-h-[220px] group">
            <img src="${ENRICH_IMAGES.propHorizon}" alt="High Physical Support SDA villa" loading="lazy" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-transparent"></div>
            <div class="relative p-5 mt-auto flex flex-col justify-end h-full min-h-[220px] text-white">
              <span class="text-[10px] font-bold tracking-widest text-accent">CATEGORY</span>
              <h3 class="mt-1 font-bold">High Physical Support</h3>
            </div>
          </article>
          <article class="reveal relative rounded-2xl overflow-hidden border border-border min-h-[220px] group" data-delay="60">
            <img src="${ENRICH_IMAGES.propParkview}" alt="Fully Accessible SDA apartment building" loading="lazy" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-transparent"></div>
            <div class="relative p-5 flex flex-col justify-end h-full min-h-[220px] text-white">
              <span class="text-[10px] font-bold tracking-widest text-accent">CATEGORY</span>
              <h3 class="mt-1 font-bold">Fully Accessible</h3>
            </div>
          </article>
          <article class="reveal relative rounded-2xl overflow-hidden border border-border min-h-[220px] group" data-delay="120">
            <img src="${ENRICH_IMAGES.propBanksia}" alt="Improved Liveability SDA home" loading="lazy" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-transparent"></div>
            <div class="relative p-5 flex flex-col justify-end h-full min-h-[220px] text-white">
              <span class="text-[10px] font-bold tracking-widest text-accent">CATEGORY</span>
              <h3 class="mt-1 font-bold">Improved Liveability</h3>
            </div>
          </article>
          <article class="reveal relative rounded-2xl overflow-hidden border border-border min-h-[220px] group" data-delay="180">
            <img src="${ENRICH_IMAGES.propCoastal}" alt="Robust SDA townhouse" loading="lazy" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-transparent"></div>
            <div class="relative p-5 flex flex-col justify-end h-full min-h-[220px] text-white">
              <span class="text-[10px] font-bold tracking-widest text-accent">CATEGORY</span>
              <h3 class="mt-1 font-bold">Robust Housing</h3>
            </div>
          </article>
        </div>
      </div>
    </section>`,

  'locations.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">OUR PORTFOLIO</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">SDA homes where participants want to live.</h2>
          <p class="mt-4 text-muted-foreground leading-relaxed">From Melbourne's west to Perth's river suburbs — purpose-built homes in connected communities, not isolated pockets.</p>
        </div>
        <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <a href="property-horizon-villa-melbourne-west.html" class="reveal group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-card transition">
            <img src="${ENRICH_IMAGES.propHorizon}" alt="Horizon Villa — High Physical Support SDA in Point Cook VIC" loading="lazy" class="aspect-[16/10] w-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="p-5"><span class="text-xs font-bold text-accent">VIC</span><h3 class="mt-1 font-bold">Horizon Villa</h3><p class="text-sm text-muted-foreground">Point Cook · High Physical Support</p></div>
          </a>
          <a href="property-parkview-apartments-parramatta.html" class="reveal group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-card transition" data-delay="60">
            <img src="${ENRICH_IMAGES.propParkview}" alt="Parkview Apartments — Fully Accessible SDA in Parramatta NSW" loading="lazy" class="aspect-[16/10] w-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="p-5"><span class="text-xs font-bold text-accent">NSW</span><h3 class="mt-1 font-bold">Parkview Apartments</h3><p class="text-sm text-muted-foreground">Parramatta · Fully Accessible</p></div>
          </a>
          <a href="property-banksia-house-brisbane-north.html" class="reveal group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-card transition" data-delay="120">
            <img src="${ENRICH_IMAGES.propBanksia}" alt="Banksia House — Robust SDA in Brisbane QLD" loading="lazy" class="aspect-[16/10] w-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="p-5"><span class="text-xs font-bold text-accent">QLD</span><h3 class="mt-1 font-bold">Banksia House</h3><p class="text-sm text-muted-foreground">Chermside · Robust</p></div>
          </a>
          <a href="property-coastal-townhouse-adelaide.html" class="reveal group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-card transition" data-delay="180">
            <img src="${ENRICH_IMAGES.propCoastal}" alt="Coastal Townhouse — SDA near Adelaide SA" loading="lazy" class="aspect-[16/10] w-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="p-5"><span class="text-xs font-bold text-accent">SA</span><h3 class="mt-1 font-bold">Coastal Townhouse</h3><p class="text-sm text-muted-foreground">Glenelg · Fully Accessible</p></div>
          </a>
          <a href="property-riverside-residence-perth.html" class="reveal group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-card transition" data-delay="240">
            <img src="${ENRICH_IMAGES.propRiverside}" alt="Riverside Residence — SDA in Perth WA" loading="lazy" class="aspect-[16/10] w-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="p-5"><span class="text-xs font-bold text-accent">WA</span><h3 class="mt-1 font-bold">Riverside Residence</h3><p class="text-sm text-muted-foreground">Rivervale · High Physical Support</p></div>
          </a>
          <a href="property-sunrise-villas-gold-coast.html" class="reveal group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-card transition" data-delay="300">
            <img src="${ENRICH_IMAGES.propSunrise}" alt="Sunrise Villas — SDA on the Gold Coast QLD" loading="lazy" class="aspect-[16/10] w-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="p-5"><span class="text-xs font-bold text-accent">QLD</span><h3 class="mt-1 font-bold">Sunrise Villas</h3><p class="text-sm text-muted-foreground">Robina · Improved Liveability</p></div>
          </a>
        </div>
        <div class="mt-10 text-center reveal">
          <a href="sda-properties.html" class="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground">View all properties →</a>
        </div>
      </div>
    </section>`,

  'our-impact.html': `
    <section class="py-20 md:py-28">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <img src="${ENRICH_IMAGES.interior}" alt="Spacious accessible SDA living area" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
        <div class="reveal" data-delay="100">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">MEASURED IN LIVES</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">A decade of outcomes, not just occupancy.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">We track tenancy length, participant satisfaction, independence goals and housemate compatibility — because a home only succeeds when someone thrives in it for years, not weeks.</p>
          <div class="mt-8 grid grid-cols-2 gap-4">
            <div class="rounded-xl bg-surface border border-border p-4"><div class="text-2xl font-bold text-primary">48hr</div><p class="text-xs text-muted-foreground mt-1">Average shortlist time</p></div>
            <div class="rounded-xl bg-surface border border-border p-4"><div class="text-2xl font-bold text-primary">24/7</div><p class="text-xs text-muted-foreground mt-1">Emergency housing response</p></div>
          </div>
        </div>
      </div>
    </section>
    <section class="bg-primary-deep text-white py-20 md:py-28">
      <div class="container-x">
        <h2 class="text-3xl md:text-4xl font-bold text-center reveal">What participants &amp; families say</h2>
        <div class="mt-12 grid md:grid-cols-3 gap-6">
          <blockquote class="reveal rounded-2xl bg-white/10 border border-white/15 p-6">
            <p class="text-sm leading-relaxed text-white/90">"For the first time I have a home that's truly mine. The hoist, the bathroom, the smart controls — everything just works."</p>
            <footer class="mt-4 text-sm font-bold">Aisha P. <span class="font-normal text-white/70">— NDIS Participant, VIC</span></footer>
          </blockquote>
          <blockquote class="reveal rounded-2xl bg-white/10 border border-white/15 p-6" data-delay="80">
            <p class="text-sm leading-relaxed text-white/90">"From the first call, Indus Ability listened. Six weeks later my son had a home that suits him and friends who feel like family."</p>
            <footer class="mt-4 text-sm font-bold">Michael R. <span class="font-normal text-white/70">— Father &amp; Carer, QLD</span></footer>
          </blockquote>
          <blockquote class="reveal rounded-2xl bg-white/10 border border-white/15 p-6" data-delay="160">
            <p class="text-sm leading-relaxed text-white/90">"Fast, professional and genuinely participant-focused. I refer with confidence — and so do my colleagues."</p>
            <footer class="mt-4 text-sm font-bold">Priya S. <span class="font-normal text-white/70">— Support Coordinator, NSW</span></footer>
          </blockquote>
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x grid grid-cols-2 md:grid-cols-4 gap-4">
        <figure class="reveal rounded-xl overflow-hidden"><img src="${ENRICH_IMAGES.participant}" alt="" loading="lazy" class="aspect-square w-full object-cover" /></figure>
        <figure class="reveal rounded-xl overflow-hidden" data-delay="40"><img src="${ENRICH_IMAGES.kitchen}" alt="" loading="lazy" class="aspect-square w-full object-cover" /></figure>
        <figure class="reveal rounded-xl overflow-hidden" data-delay="80"><img src="${ENRICH_IMAGES.community}" alt="" loading="lazy" class="aspect-square w-full object-cover" /></figure>
        <figure class="reveal rounded-xl overflow-hidden" data-delay="120"><img src="${ENRICH_IMAGES.smarthome}" alt="" loading="lazy" class="aspect-square w-full object-cover" /></figure>
      </div>
    </section>`,

  'our-process.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <img src="${ENRICH_IMAGES.smarthome}" alt="Smart accessible bedroom during SDA design phase" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
        <div class="reveal" data-delay="100">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">FROM BRIEF TO KEYS</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">A process built for certainty.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">Participants and coordinators tell us the SDA journey can feel opaque. Our six-step model is designed to give you clarity at every stage — who's responsible, what happens next, and realistic timelines.</p>
          <p class="mt-4 text-muted-foreground leading-relaxed">Typical timeline from enquiry to move-in: <strong class="text-foreground">8–16 weeks</strong> for existing stock; <strong class="text-foreground">12–18 months</strong> for new builds still in development.</p>
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x">
        <div class="grid md:grid-cols-3 gap-5">
          <figure class="reveal rounded-2xl overflow-hidden border border-border"><img src="${ENRICH_IMAGES.interior}" alt="SDA design and planning" loading="lazy" class="aspect-[4/3] w-full object-cover" /><figcaption class="p-4 bg-card text-sm font-semibold">Design &amp; allied health input</figcaption></figure>
          <figure class="reveal rounded-2xl overflow-hidden border border-border" data-delay="80"><img src="${ENRICH_IMAGES.propHorizon}" alt="SDA construction" loading="lazy" class="aspect-[4/3] w-full object-cover" /><figcaption class="p-4 bg-card text-sm font-semibold">Build &amp; certification</figcaption></figure>
          <figure class="reveal rounded-2xl overflow-hidden border border-border" data-delay="160"><img src="${ENRICH_IMAGES.support}" alt="Move-in and tenancy support" loading="lazy" class="aspect-[4/3] w-full object-cover" /><figcaption class="p-4 bg-card text-sm font-semibold">Match, move &amp; sustain</figcaption></figure>
        </div>
      </div>
    </section>`,

  'for-providers.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">PARTNERSHIP MODEL</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Housing and supports, working together.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">Indus Ability is the SDA landlord — you remain the participant's chosen SIL or allied health provider. We coordinate at handover, share vacancy alerts and handle building compliance so you can focus on support delivery.</p>
          <ul class="mt-6 space-y-3 text-sm">
            <li class="flex gap-3"><span class="text-accent">✓</span><span>Priority vacancy notifications for registered partners</span></li>
            <li class="flex gap-3"><span class="text-accent">✓</span><span>Joint tours and information sessions</span></li>
            <li class="flex gap-3"><span class="text-accent">✓</span><span>Clear maintenance SLAs — building issues aren't your problem</span></li>
          </ul>
        </div>
        <div class="reveal" data-delay="100">
          <img src="${ENRICH_IMAGES.community}" alt="SIL provider and participant in an SDA home" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x grid md:grid-cols-2 gap-6">
        <div class="reveal rounded-2xl overflow-hidden border border-border">
          <img src="${ENRICH_IMAGES.living}" alt="Shared SDA living space" loading="lazy" class="w-full aspect-video object-cover" />
          <div class="p-6 bg-card"><h3 class="font-bold text-lg">For SIL providers</h3><p class="mt-2 text-sm text-muted-foreground">Stable, certified housing stock for participants you support — with transparent tenancy terms and reactive maintenance.</p></div>
        </div>
        <div class="reveal rounded-2xl overflow-hidden border border-border" data-delay="80">
          <img src="${ENRICH_IMAGES.propRiverside}" alt="SDA property for coordinator referrals" loading="lazy" class="w-full aspect-video object-cover" />
          <div class="p-6 bg-card"><h3 class="font-bold text-lg">For support coordinators</h3><p class="mt-2 text-sm text-muted-foreground">Fast shortlists, real photos, floor plans and a dedicated housing specialist on every referral.</p></div>
        </div>
      </div>
    </section>`,

  'eligibility.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">THE PATHWAY</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Five steps to SDA in your plan.</h2>
        </div>
        <div class="mt-12 grid md:grid-cols-5 gap-4">
          ${['Talk to us', 'OT assessment', 'NDIA decision', 'Choose a home', 'Move in'].map((step, i) => `
          <div class="reveal rounded-2xl bg-card border border-border p-5 text-center" ${i ? `data-delay="${i * 50}"` : ''}>
            <div class="text-2xl font-bold text-accent">0${i + 1}</div>
            <h3 class="mt-3 font-bold text-sm">${step}</h3>
          </div>`).join('')}
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <img src="${ENRICH_IMAGES.interior}" alt="SDA home interior for eligible NDIS participants" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
        <div class="reveal" data-delay="100">
          <h2 class="text-3xl md:text-4xl font-bold">Evidence the NDIA looks for.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">An occupational therapist functional assessment is usually the cornerstone — documenting extreme functional impairment or very high support needs, the proposed design category and location rationale.</p>
          <ul class="mt-6 space-y-3 text-sm text-muted-foreground">
            <li class="flex gap-3"><span class="text-accent font-bold">1.</span><span>OT report with SDA recommendation and design category</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">2.</span><span>Supporting clinical letters from treating team</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">3.</span><span>Housing history — why standard housing is insufficient</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">4.</span><span>SDA goals aligned with your NDIS plan</span></li>
          </ul>
          <a href="contact.html" class="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Get eligibility guidance →</a>
        </div>
      </div>
    </section>`,

  'participants.html': `
    <section class="py-20 md:py-28">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">YOUR RIGHTS</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Choice, control &amp; a home that's yours.</h2>
          <p class="mt-4 text-muted-foreground leading-relaxed">SDA gives you the right to choose your home, your housemates and your support providers independently. We protect that separation — we are your landlord, not your support agency.</p>
        </div>
        <div class="mt-12 grid md:grid-cols-3 gap-6">
          <div class="reveal rounded-2xl border border-border bg-card overflow-hidden">
            <img src="${ENRICH_IMAGES.smarthome}" alt="Smart controls in participant bedroom" loading="lazy" class="aspect-video w-full object-cover" />
            <div class="p-6"><h3 class="font-bold">Your preferences matter</h3><p class="mt-2 text-sm text-muted-foreground">Suburbs, housemates, technology and layout — we match to what you want, not what's convenient.</p></div>
          </div>
          <div class="reveal rounded-2xl border border-border bg-card overflow-hidden" data-delay="80">
            <img src="${ENRICH_IMAGES.bathroom}" alt="Accessible ensuite bathroom" loading="lazy" class="aspect-video w-full object-cover" />
            <div class="p-6"><h3 class="font-bold">No hidden costs</h3><p class="mt-2 text-sm text-muted-foreground">SDA is NDIS-funded. You pay a Reasonable Rent Contribution — we explain every cost before you sign.</p></div>
          </div>
          <div class="reveal rounded-2xl border border-border bg-card overflow-hidden" data-delay="160">
            <img src="${ENRICH_IMAGES.community}" alt="Community connection near SDA home" loading="lazy" class="aspect-video w-full object-cover" />
            <div class="p-6"><h3 class="font-bold">Stay connected</h3><p class="mt-2 text-sm text-muted-foreground">We prioritise locations near family, friends, GP, clubs and the places that matter to you.</p></div>
          </div>
        </div>
      </div>
    </section>`,

  'families-carers.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <img src="${ENRICH_IMAGES.living}" alt="Family visiting a participant in their SDA home" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
        <div class="reveal" data-delay="100">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">PEACE OF MIND</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Safety you can see — not just hear about.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">We walk families through every layer of safeguards: design certification, emergency systems, tenancy rights, housemate agreements and our 24/7 housing response line.</p>
          <p class="mt-4 text-muted-foreground leading-relaxed">Transition doesn't have to happen overnight. Sleepovers, weekend stays and gradual move-in plans are all part of how we work.</p>
        </div>
      </div>
    </section>`,

  'support-coordinators.html': `
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">REFERRAL SUPPORT</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Everything you need to refer with confidence.</h2>
        </div>
        <div class="mt-12 grid md:grid-cols-3 gap-6">
          <div class="reveal rounded-2xl bg-card border border-border p-6">
            <img src="${ENRICH_IMAGES.propHorizon}" alt="" loading="lazy" class="rounded-xl aspect-video w-full object-cover mb-4" />
            <h3 class="font-bold">Real photos &amp; floor plans</h3>
            <p class="mt-2 text-sm text-muted-foreground">No stock imagery — every property has documentation you can share with participants and families.</p>
          </div>
          <div class="reveal rounded-2xl bg-card border border-border p-6" data-delay="80">
            <img src="${ENRICH_IMAGES.kitchen}" alt="" loading="lazy" class="rounded-xl aspect-video w-full object-cover mb-4" />
            <h3 class="font-bold">48-hour shortlists</h3>
            <p class="mt-2 text-sm text-muted-foreground">Most referrals receive a tailored shortlist within two business days of the discovery call.</p>
          </div>
          <div class="reveal rounded-2xl bg-card border border-border p-6" data-delay="160">
            <img src="${ENRICH_IMAGES.bedroom}" alt="" loading="lazy" class="rounded-xl aspect-video w-full object-cover mb-4" />
            <h3 class="font-bold">Named housing specialist</h3>
            <p class="mt-2 text-sm text-muted-foreground">Repeat referrers get a direct line — not a generic inbox.</p>
          </div>
        </div>
      </div>
    </section>`,

  'contact.html': `
    <section class="py-16 md:py-20 bg-surface border-t border-border">
      <div class="container-x">
        <h2 class="text-2xl md:text-3xl font-bold text-center reveal">Trusted by participants, families &amp; coordinators nationwide</h2>
        <div class="mt-10 grid sm:grid-cols-3 gap-4">
          <figure class="reveal rounded-xl overflow-hidden"><img src="${ENRICH_IMAGES.hero}" alt="SDA home exterior" loading="lazy" class="aspect-[16/10] w-full object-cover" /></figure>
          <figure class="reveal rounded-xl overflow-hidden" data-delay="60"><img src="${ENRICH_IMAGES.interior}" alt="Accessible interior" loading="lazy" class="aspect-[16/10] w-full object-cover" /></figure>
          <figure class="reveal rounded-xl overflow-hidden" data-delay="120"><img src="${ENRICH_IMAGES.community}" alt="Community life in SDA" loading="lazy" class="aspect-[16/10] w-full object-cover" /></figure>
        </div>
      </div>
    </section>`,

  'index.html': `
    <section class="py-20 md:py-28 bg-primary-deep text-white">
      <div class="container-x">
        <div class="max-w-3xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">AUSTRALIA'S SDA LANDSCAPE</span>
          <h2 class="mt-4 text-3xl md:text-5xl font-bold leading-tight">Why specialist housing matters — and why quality still lags demand.</h2>
          <p class="mt-6 text-lg text-white/85 leading-relaxed">More than 28,000 NDIS participants have SDA funding in their plans, yet certified stock in well-located suburbs remains scarce. The gap between funding and habitable homes is where families wait years, coordinators burn out searching, and participants stay in settings that cannot safely meet their needs.</p>
        </div>
        <div class="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="reveal rounded-2xl bg-white/10 border border-white/15 p-6">
            <div class="text-3xl font-bold text-accent">28k+</div>
            <p class="mt-2 text-sm text-white/80">Participants with SDA funding nationally</p>
          </div>
          <div class="reveal rounded-2xl bg-white/10 border border-white/15 p-6" data-delay="60">
            <div class="text-3xl font-bold text-accent">65+</div>
            <p class="mt-2 text-sm text-white/80">Certified homes in our portfolio</p>
          </div>
          <div class="reveal rounded-2xl bg-white/10 border border-white/15 p-6" data-delay="120">
            <div class="text-3xl font-bold text-accent">5</div>
            <p class="mt-2 text-sm text-white/80">States with active developments</p>
          </div>
          <div class="reveal rounded-2xl bg-white/10 border border-white/15 p-6" data-delay="180">
            <div class="text-3xl font-bold text-accent">48hr</div>
            <p class="mt-2 text-sm text-white/80">Typical referral shortlist turnaround</p>
          </div>
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28 bg-surface">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">LIFE IN SDA</span>
          <h2 class="mt-3 text-3xl md:text-5xl font-bold">Homes built for independence — in pictures.</h2>
        </div>
        <div class="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <figure class="reveal col-span-2 row-span-2 rounded-2xl overflow-hidden"><img src="${ENRICH_IMAGES.hero}" alt="Modern SDA home exterior at dusk" loading="lazy" class="w-full h-full min-h-[280px] object-cover" /></figure>
          <figure class="reveal rounded-2xl overflow-hidden" data-delay="60"><img src="${ENRICH_IMAGES.kitchen}" alt="Accessible kitchen" loading="lazy" class="aspect-square w-full object-cover" /></figure>
          <figure class="reveal rounded-2xl overflow-hidden" data-delay="120"><img src="${ENRICH_IMAGES.bathroom}" alt="Roll-in shower bathroom" loading="lazy" class="aspect-square w-full object-cover" /></figure>
          <figure class="reveal rounded-2xl overflow-hidden" data-delay="180"><img src="${ENRICH_IMAGES.participant}" alt="Participant independence" loading="lazy" class="aspect-square w-full object-cover" /></figure>
          <figure class="reveal rounded-2xl overflow-hidden" data-delay="240"><img src="${ENRICH_IMAGES.community}" alt="Community connection" loading="lazy" class="aspect-square w-full object-cover" /></figure>
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">HOW WE DIFFER</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Housing-only focus. Participant-first delivery.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">Unlike generalist disability providers, Indus Ability does one thing: Specialist Disability Accommodation. That means every team member — from development managers to tenancy officers — understands SDA design categories, NDIA enrolment, reasonable rent contributions and the separation between housing and SIL.</p>
          <p class="mt-4 text-muted-foreground leading-relaxed">We co-design with OTs and participants before concrete is poured. We certify before enrolment. We stay as landlord after move-in — because a tenancy only succeeds when the building keeps working for years.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="about.html" class="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Our story →</a>
            <a href="our-process.html" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold">How it works</a>
          </div>
        </div>
        <div class="reveal" data-delay="100">
          <img src="${ENRICH_IMAGES.interior}" alt="Spacious accessible SDA living area" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
      </div>
    </section>`,

  'sda-properties.html': `
    <section class="py-20 md:py-28 bg-surface border-t border-border">
      <div class="container-x">
        <div class="max-w-2xl reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">PORTFOLIO INSIGHT</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Real homes. Real photos. No stock imagery.</h2>
          <p class="mt-4 text-muted-foreground leading-relaxed">Every listing includes design category certification, floor plans, accessibility features and honest vacancy status. We believe coordinators and families deserve the same transparency they'd expect when renting any other home.</p>
        </div>
        <div class="mt-12 grid md:grid-cols-3 gap-6">
          <div class="reveal rounded-2xl overflow-hidden border border-border bg-card">
            <img src="${ENRICH_IMAGES.propHorizon}" alt="High Physical Support villa Melbourne" loading="lazy" class="aspect-video w-full object-cover" />
            <div class="p-6"><h3 class="font-bold">High Physical Support</h3><p class="mt-2 text-sm text-muted-foreground">Hoists, backup power, fire sprinklers and 1500mm circulation — for participants with the highest physical needs.</p></div>
          </div>
          <div class="reveal rounded-2xl overflow-hidden border border-border bg-card" data-delay="80">
            <img src="${ENRICH_IMAGES.propParkview}" alt="Fully Accessible apartments Sydney" loading="lazy" class="aspect-video w-full object-cover" />
            <div class="p-6"><h3 class="font-bold">Fully Accessible</h3><p class="mt-2 text-sm text-muted-foreground">Step-free access, reachable fixtures and robust wet areas — wheelchair-friendly without compromise on design.</p></div>
          </div>
          <div class="reveal rounded-2xl overflow-hidden border border-border bg-card" data-delay="160">
            <img src="${ENRICH_IMAGES.propSunrise}" alt="Improved Liveability home Gold Coast" loading="lazy" class="aspect-video w-full object-cover" />
            <div class="p-6"><h3 class="font-bold">Improved Liveability &amp; Robust</h3><p class="mt-2 text-sm text-muted-foreground">Sensory-friendly finishes or reinforced construction for participants who need environments built to last.</p></div>
          </div>
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <img src="${ENRICH_IMAGES.living}" alt="Open plan accessible living in SDA property" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
        <div class="reveal" data-delay="100">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">MATCHING GUIDE</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">How to choose the right property.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">Start with your SDA design category in your NDIS plan — it determines which dwellings you can access. Then filter by location, housemate preferences, build type and availability timeline.</p>
          <ul class="mt-6 space-y-3 text-sm text-muted-foreground">
            <li class="flex gap-3"><span class="text-accent font-bold">1.</span><span>Confirm SDA funding and design category with your coordinator</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">2.</span><span>Shortlist 2–3 properties in your preferred suburbs</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">3.</span><span>Book a tour — virtual or in-person with OT present</span></li>
            <li class="flex gap-3"><span class="text-accent font-bold">4.</span><span>Review tenancy agreement and reasonable rent contribution</span></li>
          </ul>
          <a href="contact.html" class="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Get a personalised shortlist →</a>
        </div>
      </div>
    </section>`,

  'resources.html': `
    <section class="py-16 md:py-24 border-t border-border">
      <div class="container-x grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div class="reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">WRITTEN BY SPECIALISTS</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">Housing expertise you can trust.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">Every article is reviewed by our SDA intake team — people who work with participants, OTs and support coordinators every week. We translate policy and design standards into guidance you can use in planning meetings and NDIA submissions.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="contact.html" class="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Ask a question →</a>
            <a href="support-coordinators.html" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold text-foreground hover:border-primary/40 transition">Coordinator resources</a>
          </div>
        </div>
        <div class="reveal grid grid-cols-2 gap-3" data-delay="100">
          <img src="${ENRICH_IMAGES.support}" alt="Indus Ability housing specialist with a participant" loading="lazy" class="rounded-xl aspect-square object-cover shadow-card" />
          <img src="${ENRICH_IMAGES.participant}" alt="Participant in an accessible SDA home" loading="lazy" class="rounded-xl aspect-square object-cover shadow-card" />
          <img src="${ENRICH_IMAGES.community}" alt="Community living in Specialist Disability Accommodation" loading="lazy" class="rounded-xl col-span-2 aspect-[2/1] object-cover shadow-card" />
        </div>
      </div>
    </section>`,

  'news.html': `
    <section class="py-20 md:py-28 bg-surface border-t border-border">
      <div class="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <span class="text-xs font-bold tracking-[0.2em] text-accent">INDUSTRY PERSPECTIVE</span>
          <h2 class="mt-3 text-3xl md:text-4xl font-bold">SDA news that affects your housing journey.</h2>
          <p class="mt-5 text-muted-foreground leading-relaxed">Policy shifts, enrolment updates and design standard changes ripple through to participants waiting for homes. We publish analysis — not just announcements — so you understand what it means for timelines, funding and choice.</p>
        </div>
        <div class="reveal" data-delay="100">
          <img src="${ENRICH_IMAGES.hero}" alt="New SDA development" loading="lazy" class="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
        </div>
      </div>
    </section>
    <section class="py-20 md:py-28">
      <div class="container-x">
        <div class="grid md:grid-cols-3 gap-5">
          <figure class="reveal rounded-2xl overflow-hidden border border-border"><img src="${ENRICH_IMAGES.propHorizon}" alt="Melbourne west SDA expansion" loading="lazy" class="aspect-[16/10] w-full object-cover" /><figcaption class="p-4 bg-card text-sm"><strong>Development updates</strong> — new stock and completion dates</figcaption></figure>
          <figure class="reveal rounded-2xl overflow-hidden border border-border" data-delay="80"><img src="${ENRICH_IMAGES.interior}" alt="Design standard insights" loading="lazy" class="aspect-[16/10] w-full object-cover" /><figcaption class="p-4 bg-card text-sm"><strong>Design insights</strong> — what certification really requires</figcaption></figure>
          <figure class="reveal rounded-2xl overflow-hidden border border-border" data-delay="160"><img src="${ENRICH_IMAGES.support}" alt="Participant stories" loading="lazy" class="aspect-[16/10] w-full object-cover" /><figcaption class="p-4 bg-card text-sm"><strong>Participant voices</strong> — move-in stories and outcomes</figcaption></figure>
        </div>
      </div>
    </section>`,

  '404.html': `
    <section class="py-16 md:py-20 bg-surface">
      <div class="container-x">
        <p class="text-center text-muted-foreground reveal mb-8">Try one of these popular pages:</p>
        <div class="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <a href="sda-properties.html" class="reveal group rounded-xl overflow-hidden border border-border bg-card hover:shadow-card transition">
            <img src="${ENRICH_IMAGES.propParkview}" alt="Browse SDA properties" loading="lazy" class="aspect-video w-full object-cover group-hover:scale-105 transition" />
            <div class="p-4 text-sm font-bold">Browse properties</div>
          </a>
          <a href="contact.html" class="reveal group rounded-xl overflow-hidden border border-border bg-card hover:shadow-card transition" data-delay="60">
            <img src="${ENRICH_IMAGES.support}" alt="Contact Indus Ability" loading="lazy" class="aspect-video w-full object-cover group-hover:scale-105 transition" />
            <div class="p-4 text-sm font-bold">Contact us</div>
          </a>
          <a href="sda-explained.html" class="reveal group rounded-xl overflow-hidden border border-border bg-card hover:shadow-card transition" data-delay="120">
            <img src="${ENRICH_IMAGES.interior}" alt="What is SDA" loading="lazy" class="aspect-video w-full object-cover group-hover:scale-105 transition" />
            <div class="p-4 text-sm font-bold">What is SDA?</div>
          </a>
        </div>
      </div>
    </section>`,
};
