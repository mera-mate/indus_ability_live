function initPropertyDetail() {
  const slug = document.body.dataset.propertySlug;
  if (!slug || typeof getProperty !== 'function') return;
  const p = getProperty(slug);
  if (!p) {
    window.location.href = '404.html';
    return;
  }
  document.title = `${p.name}, ${p.suburb} ${p.state} — ${p.category} SDA | Indus Ability`;

  let active = 0;
  const heroImg = document.getElementById('hero-img');
  const heroVideo = document.getElementById('hero-video');
  const thumbs = document.getElementById('gallery-thumbs');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');

  const setActive = (i) => {
    active = (i + p.gallery.length) % p.gallery.length;
    const g = p.gallery[active];
    if (g.type === 'video') {
      if (heroImg) heroImg.classList.add('hidden');
      if (heroVideo) {
        heroVideo.classList.remove('hidden');
        if (heroVideo.getAttribute('src') !== g.src) heroVideo.src = g.src;
        if (g.poster) heroVideo.poster = g.poster;
        heroVideo.setAttribute('aria-label', g.alt || 'Property video tour');
        heroVideo.play().catch(() => {});
      }
    } else {
      if (heroVideo) {
        heroVideo.pause();
        heroVideo.classList.add('hidden');
      }
      if (heroImg) {
        heroImg.classList.remove('hidden');
        heroImg.src = g.src;
        heroImg.alt = g.alt;
      }
    }
    thumbs?.querySelectorAll('button').forEach((b, idx) => {
      b.classList.toggle('ring-accent', idx === active);
      b.classList.toggle('ring-white/40', idx !== active);
    });
  };

  prevBtn?.addEventListener('click', () => setActive(active - 1));
  nextBtn?.addEventListener('click', () => setActive(active + 1));
  thumbs?.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => setActive(i)));

  // Zone explorer
  const zones = buildAccessZones(p);
  let activeZone = 0;
  const zoneTabs = document.getElementById('zone-tabs');
  const zonePanel = document.getElementById('zone-panel');

  const renderZone = () => {
    const z = zones[activeZone];
    const image = p.gallery[z.imageIndex] ?? p.gallery[0];
    const imageSrc = image.type === 'video' ? (image.poster || image.src) : image.src;
    if (!zonePanel) return;
    zonePanel.innerHTML = `
      <div class="relative aspect-[16/10] bg-surface">
        <img src="${imageSrc}" alt="${z.label} at ${p.name}" class="w-full h-full object-cover" loading="lazy" />
        <div class="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur px-3 py-1.5 text-xs font-bold text-white">${z.label}</div>
        <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
          <p class="text-sm bg-black/55 backdrop-blur px-3 py-1.5 rounded-full">${image.caption}</p>
          <p class="text-xs bg-black/55 backdrop-blur px-2.5 py-1 rounded-full">Zone ${activeZone + 1} / ${zones.length}</p>
        </div>
      </div>
      <div class="p-6 md:p-8">
        <h3 class="text-xl md:text-2xl font-bold">${z.label}</h3>
        <p class="mt-3 text-muted-foreground leading-relaxed">${z.blurb}</p>
        <ul class="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2">
          ${z.features.map((f) => `<li class="flex items-start gap-2 text-sm">${icon('checkCircle2', 'mt-0.5 h-4 w-4 text-accent shrink-0')} ${f}</li>`).join('')}
        </ul>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-border zone-nav-row">
          <button type="button" id="zone-prev" class="inline-flex items-center gap-2 rounded-full border border-input bg-background px-4 py-2 text-sm font-semibold hover:bg-surface">${icon('chevronLeft', 'h-4 w-4')} Previous zone</button>
          <a href="#enquiry" class="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-5 py-2 text-sm font-bold">Ask about this zone ${icon('arrowRight', 'h-4 w-4')}</a>
          <button type="button" id="zone-next" class="inline-flex items-center gap-2 rounded-full border border-input bg-background px-4 py-2 text-sm font-semibold hover:bg-surface">Next zone ${icon('chevronRight', 'h-4 w-4')}</button>
        </div>
      </div>`;
    zonePanel.querySelector('#zone-prev')?.addEventListener('click', () => { activeZone = (activeZone - 1 + zones.length) % zones.length; renderZone(); renderZoneTabs(); });
    zonePanel.querySelector('#zone-next')?.addEventListener('click', () => { activeZone = (activeZone + 1) % zones.length; renderZone(); renderZoneTabs(); });
  };

  const renderZoneTabs = () => {
    if (!zoneTabs) return;
    zoneTabs.innerHTML = zones.map((z, i) => `
      <li><button type="button" data-zone="${i}" class="w-full text-left flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition border ${i === activeZone ? 'bg-primary text-primary-foreground border-primary shadow-sm' : 'bg-surface text-foreground border-transparent hover:border-border'}">
        <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl ${i === activeZone ? 'bg-primary-foreground/15' : 'bg-accent/10 text-accent'}">${z.label.charAt(0)}</span>
        <span class="leading-tight">${z.label}</span>
      </button></li>`).join('');
    zoneTabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      activeZone = parseInt(b.dataset.zone, 10);
      renderZone();
      renderZoneTabs();
    }));
  };

  renderZoneTabs();
  renderZone();

  // Populate static fields
  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setText('prop-name', p.name);
  setText('prop-status', p.status);
  setText('prop-category', p.category);
  setText('prop-address', p.address ? `${p.address}, ${p.suburb}, ${p.state} ${p.postcode}` : `${p.suburb}, ${p.state} ${p.postcode}`);
  setText('prop-beds-type', `${p.bedrooms} Bed · ${p.buildType}`);
  setText('prop-available', `Available ${p.available}`);

  const related = properties.filter((x) => x.slug !== p.slug).slice(0, 3);
  const relatedEl = document.getElementById('related-properties');
  if (relatedEl) {
    relatedEl.innerHTML = related.map((r) => {
      const thumbItem = r.gallery.find((g) => g.type !== 'video') || r.gallery[0];
      const thumbSrc = thumbItem.type === 'video' ? thumbItem.poster : thumbItem.src;
      return `
      <a href="property-${r.slug}.html" class="group rounded-2xl border border-border bg-card overflow-hidden block">
        <div class="relative aspect-[4/3] overflow-hidden">
          <img src="${thumbSrc}" alt="${thumbItem.alt}" loading="lazy" class="h-full w-full object-cover group-hover:scale-105 transition" />
          <span class="absolute top-3 left-3 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-bold">${r.status}</span>
        </div>
        <div class="p-5">
          <span class="text-xs font-bold text-accent">${r.category.toUpperCase()}</span>
          <h3 class="mt-1 font-bold group-hover:text-primary transition">${r.name}</h3>
          <p class="text-sm text-muted-foreground inline-flex items-center gap-1 mt-1">${icon('mapPin', 'h-3.5 w-3.5')} ${r.suburb}, ${r.state}</p>
        </div>
      </a>`;
    }).join('');
  }

  const mapFrame = document.getElementById('map-frame');
  if (mapFrame) {
    const mapQuery = p.address
      ? `${p.address}, ${p.suburb} ${p.state} ${p.postcode} Australia`
      : `${p.suburb} ${p.state} ${p.postcode} Australia`;
    mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;
  }

  const descEl = document.getElementById('prop-description');
  if (descEl) descEl.innerHTML = p.description.map((para) => `<p>${para}</p>`).join('');

  const highlightsEl = document.getElementById('prop-highlights');
  if (highlightsEl) highlightsEl.innerHTML = p.highlights.map((h, i) => `
    <div class="rounded-lg border border-border bg-background p-3 flex gap-3 items-start">
      <span class="text-xs font-bold text-accent w-6">${String(i + 1).padStart(2, '0')}</span>
      <span class="text-sm">${h}</span>
    </div>`).join('');

  const accessEl = document.getElementById('prop-accessibility');
  if (accessEl) accessEl.innerHTML = p.accessibility.map((a) => `
    <div class="border-l-2 border-accent pl-4">
      <h3 class="font-bold">${a.title}</h3>
      <p class="text-sm text-muted-foreground mt-1">${a.detail}</p>
    </div>`).join('');

  const locationEl = document.getElementById('prop-location');
  if (locationEl) locationEl.innerHTML = p.location.map((l) => `
    <li class="flex gap-2 text-sm">${icon('checkCircle2', 'h-4 w-4 text-accent shrink-0 mt-0.5')}
      <span><span class="font-semibold">${l.title}:</span> <span class="text-muted-foreground">${l.detail}</span></span>
    </li>`).join('');

  const nearbyEl = document.getElementById('prop-nearby');
  if (nearbyEl) nearbyEl.innerHTML = p.nearby.map((n) => `
    <div class="flex justify-between text-sm border-b border-border py-2"><span>${n.name}</span><span class="text-muted-foreground">${n.distance}</span></div>`).join('');

  setText('prop-sil', p.sil);
  setText('prop-pricing', p.pricing);
  const floorplan = document.getElementById('prop-floorplan');
  if (floorplan) { floorplan.src = p.floorplan; floorplan.alt = `${p.name} floor plan`; }

  ['bedrooms', 'bathrooms', 'parking', 'residents'].forEach((k) => setText(`stat-${k}`, String(p[k])));
  const quickInfo = document.getElementById('quick-info');
  if (quickInfo) {
    const rows = [['Property', p.name], ['Location', p.address ? `${p.address}, ${p.suburb}, ${p.state} ${p.postcode}` : `${p.suburb}, ${p.state}`], ['Category', p.category], ['Build Type', p.buildType], ['Status', p.status], ['Available', p.available], ['Bedrooms', p.bedrooms], ['Bathrooms', p.bathrooms], ['Parking', p.parking], ['Residents', p.residents]];
    quickInfo.innerHTML = rows.map(([k, v]) => `<div class="flex justify-between py-2"><dt class="text-muted-foreground">${k}</dt><dd class="font-semibold text-right">${v}</dd></div>`).join('');
  }

  const enquiryForm = document.querySelector('form[data-success="#enquiry-success"]');
  if (enquiryForm) {
    enquiryForm.dataset.formType = 'Property Enquiry';
    let propField = enquiryForm.querySelector('input[name="property"]');
    if (!propField) {
      propField = document.createElement('input');
      propField.type = 'hidden';
      propField.name = 'property';
      enquiryForm.appendChild(propField);
    }
    propField.value = p.address ? `${p.name} — ${p.address}, ${p.suburb}, ${p.state}` : `${p.name} — ${p.suburb}, ${p.state}`;
  }

  if (thumbs) {
    thumbs.innerHTML = p.gallery.map((g, i) => {
      const thumbSrc = g.type === 'video' ? (g.poster || g.src) : g.src;
      const playBadge = g.type === 'video' ? '<span class="absolute inset-0 grid place-items-center bg-black/35 text-white text-[10px] font-bold">▶</span>' : '';
      return `
      <button type="button" aria-label="Show ${g.type === 'video' ? 'video' : 'photo'} ${i + 1}" class="relative h-12 w-16 overflow-hidden rounded-md ring-2 transition ${i === 0 ? 'ring-accent' : 'ring-white/40 hover:ring-white'}">
        <img src="${thumbSrc}" alt="" class="h-full w-full object-cover" loading="lazy" />
        ${playBadge}
      </button>`;
    }).join('');
    thumbs.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => setActive(i)));
  }
  if (p.gallery[0]) setActive(0);
}

function buildAccessZones(p) {
  const isHPS = p.category === 'High Physical Support';
  const isRobust = p.category === 'Robust';
  const isSensory = p.category === 'Improved Liveability';
  return [
    { id: 'entry', label: 'Step-free entry', blurb: 'Level, continuous access from the street through to every room — no thresholds, no surprises.', imageIndex: 0, features: ['Level path from footpath to front door', '950mm clear-width entry door with lever hardware', 'Powered or easy-pull door option', 'Video intercom at accessible height'] },
    { id: 'living', label: 'Open living & circulation', blurb: 'Generous 1500mm circulation throughout, with clear sightlines and turning circles in every shared space.', imageIndex: 1, features: ['Minimum 1500mm clear circulation', 'Turning circles in living, dining and kitchen', 'Slip-resistant, low-pile flooring', isSensory ? 'Acoustic treatment for sensory comfort' : 'Open sightlines between living zones'] },
    { id: 'kitchen', label: 'Accessible kitchen', blurb: 'Universal-design kitchen with knee clearance, side-opening appliances and lever tapware.', imageIndex: 2, features: ['Lowered benchtop with knee clearance', 'Induction cooktop with safety cut-off', 'Side-opening oven and microwave', 'Pull-out pantry and accessible storage'] },
    { id: 'transfer', label: 'Transfer space & hoist', blurb: isHPS ? 'Continuous structural ceiling hoist track from bedroom through to ensuite, with full transfer clearance both sides of the bed.' : 'Generous transfer clearance either side of the bed and clear paths to bathroom and wardrobe.', imageIndex: 3, features: isHPS ? ['Structural ceiling hoist (bedroom → ensuite)', '1500mm transfer space both sides of bed', 'Reinforced walls for grab rails and equipment', 'Space for hospital-grade adjustable bed'] : ['Transfer space both sides of the bed', 'Reinforced walls ready for grab rails', 'Clear path to ensuite and wardrobe', 'Mobile hoist compatible (on request)'] },
    { id: 'bathroom', label: 'Accessible bathroom', blurb: 'Roll-in shower, accessible WC and height-considered basin — designed for safe, dignified personal care.', imageIndex: 4, features: ['Level-entry roll-in shower with grab rails', 'Wall-hung WC with side transfer space', isHPS ? 'Height-adjustable basin' : 'Accessible basin with knee clearance', 'Anti-slip wet-area flooring', 'Folding shower seat (on request)'] },
    { id: 'sensory', label: 'Sensory-friendly zones', blurb: isSensory ? 'Calm sensory environment with controlled lighting, soft acoustics and intuitive wayfinding.' : 'Quiet retreat zones with adjustable lighting and reduced sensory load when needed.', imageIndex: 1, features: ['Dimmable, glare-reduced lighting', 'Blackout blinds with smart control', 'Acoustic treatment to reduce echo', 'High-contrast wayfinding cues', isRobust ? 'Sound-dampened bedrooms' : 'Calm colour palette and matt finishes'] },
    { id: 'safety', label: 'Safety & emergency egress', blurb: 'Every room has an accessible emergency egress path, with visual and audible alarms and backup power where required.', imageIndex: 0, features: ['Hard-wired smoke alarms with visual alerts', isHPS ? 'Fire sprinklers throughout (HPS requirement)' : 'Accessible egress from every room', isHPS ? 'Backup power for life-support equipment' : 'Backup power option for essential circuits', 'Nurse-call / emergency call points'] },
    { id: 'outdoor', label: 'Outdoor & parking', blurb: 'Accessible outdoor living and parking that connects seamlessly to the home.', imageIndex: 0, features: [`${p.parking} accessible parking bay${p.parking > 1 ? 's' : ''} with extra transfer width`, 'Level, sealed path from parking to entry', 'Step-free outdoor living / courtyard', 'Shaded, sensory-considered planting'] },
  ];
}
