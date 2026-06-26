/* eslint-disable no-unused-vars */
function applySeoContent() {
  const page = typeof seoPageKey === 'function' ? seoPageKey() : 'index.html';
  const content = window.SEO_CONTENT && window.SEO_CONTENT[page];
  if (!content) return;

  const hero = document.querySelector('main section:first-of-type');
  if (hero) {
    const h1 = hero.querySelector('h1');
    const lead = hero.querySelector('p');
    if (h1 && content.h1) h1.innerHTML = content.h1;
    if (lead && content.heroLead) lead.textContent = content.heroLead;
  }

  if (content.imageAlts) {
    Object.entries(content.imageAlts).forEach(([srcPart, alt]) => {
      document.querySelectorAll(`img[src*="${srcPart}"]`).forEach((img) => {
        if (!img.alt || img.alt.trim() === '') img.alt = alt;
      });
    });
  }
}

function fixSeoImageAlts() {
  const defaults = {
    'sda-hero.jpg': 'Specialist Disability Accommodation home — Indus Ability NDIS SDA provider Australia',
    'sda-interior.jpg': 'Accessible SDA interior open-plan living — NDIS disability housing Australia',
    'sda-bathroom.jpg': 'Accessible roll-in bathroom in an NDIS Specialist Disability Accommodation home',
    'lifestyle-support.jpg': 'Indus Ability housing specialist supporting an NDIS participant',
    'lifestyle-participant.jpg': 'NDIS participant in a purpose-built Specialist Disability Accommodation home',
    'lifestyle-community.jpg': 'Community living in Specialist Disability Accommodation — Indus Ability',
    'lifestyle-smarthome.jpg': 'Smart-home technology in an accessible NDIS SDA dwelling',
    'property-floorplan.jpg': 'SDA home floor plan — accessible disability housing layout',
  };

  document.querySelectorAll('main img[alt=""]').forEach((img) => {
    const src = img.getAttribute('src') || '';
    const key = Object.keys(defaults).find((k) => src.includes(k));
    if (key) img.alt = defaults[key];
    else if (src.includes('prop-') || src.includes('property-')) {
      img.alt = 'Indus Ability Specialist Disability Accommodation property — NDIS SDA home Australia';
    }
  });

  document.querySelectorAll('main img[src*="pravatar"]').forEach((img) => {
    if (!img.alt || img.alt.trim() === '') img.alt = 'Indus Ability SDA participant testimonial';
  });
}

function renderSeoBreadcrumbs() {
  const page = typeof seoPageKey === 'function' ? seoPageKey() : 'index.html';
  const config = window.PAGE_SEO && window.PAGE_SEO[page];
  if (!config || !config.breadcrumbs || config.breadcrumbs.length <= 1) return;

  const main = document.querySelector('main');
  if (!main || document.querySelector('.seo-breadcrumbs')) return;

  const nav = document.createElement('nav');
  nav.className = 'seo-breadcrumbs';
  nav.setAttribute('aria-label', 'Breadcrumb');
  nav.innerHTML = `<ol class="seo-breadcrumbs__list">${config.breadcrumbs.map((c, i) => {
    const isLast = i === config.breadcrumbs.length - 1;
    return `<li class="seo-breadcrumbs__item">${isLast
      ? `<span aria-current="page">${c.name}</span>`
      : `<a href="${c.url}">${c.name}</a><span class="seo-breadcrumbs__sep" aria-hidden="true">/</span>`}</li>`;
  }).join('')}</ol>`;

  main.insertBefore(nav, main.firstChild);
}

function renderSeoInternalLinks() {
  const page = typeof seoPageKey === 'function' ? seoPageKey() : 'index.html';
  if (page === 'index.html' || page === '404.html') return;

  const main = document.querySelector('main');
  if (!main || document.querySelector('.seo-related-links')) return;

  const linksByPage = {
    'about.html': [
      { href: 'sda-explained.html', label: 'What is SDA?', desc: 'Learn about Specialist Disability Accommodation funding and design categories.' },
      { href: 'our-process.html', label: 'Our SDA Process', desc: 'From enquiry to move-in in six clear steps.' },
      { href: 'contact.html', label: 'Contact Us', desc: 'Speak with our SDA housing specialists.' },
    ],
    'sda-explained.html': [
      { href: 'eligibility.html', label: 'SDA Eligibility', desc: 'Check if you may qualify for NDIS SDA funding.' },
      { href: 'sda-properties.html', label: 'Browse SDA Properties', desc: 'View available and upcoming NDIS homes.' },
      { href: 'resources.html', label: 'SDA Resources', desc: 'Free guides and articles for participants and coordinators.' },
    ],
    'eligibility.html': [
      { href: 'sda-explained.html', label: 'SDA Explained', desc: 'Understand what Specialist Disability Accommodation is.' },
      { href: 'participants.html', label: 'For Participants', desc: 'How we help NDIS participants find SDA homes.' },
      { href: 'contact.html', label: 'Get Eligibility Help', desc: 'Speak to our housing team about your situation.' },
    ],
    'sda-properties.html': [
      { href: 'sda-housing.html', label: 'SDA Design Categories', desc: 'High Physical Support, Fully Accessible, Robust & Improved Liveability.' },
      { href: 'locations.html', label: 'SDA by State', desc: 'Homes across VIC, NSW, QLD, SA and WA.' },
      { href: 'contact.html', label: 'Register Interest', desc: 'Tell us what SDA home you are looking for.' },
    ],
  };

  const defaultLinks = [
    { href: 'sda-explained.html', label: 'What is SDA?', desc: 'Specialist Disability Accommodation explained in plain language.' },
    { href: 'sda-properties.html', label: 'SDA Properties', desc: 'Browse NDIS Specialist Disability Accommodation homes.' },
    { href: 'contact.html', label: 'Contact Indus Ability', desc: 'Enquire about SDA housing — response within one business day.' },
  ];

  const links = linksByPage[page] || defaultLinks;
  const section = document.createElement('section');
  section.className = 'seo-related-links bg-surface border-t border-border py-12 md:py-16';
  section.setAttribute('aria-label', 'Related SDA pages');
  section.innerHTML = `
    <div class="container-x">
      <h2 class="text-xl md:text-2xl font-bold">Explore Specialist Disability Accommodation</h2>
      <p class="mt-2 text-sm text-muted-foreground max-w-2xl">Continue learning about NDIS SDA housing with Indus Ability — Australia's dedicated Specialist Disability Accommodation provider.</p>
      <div class="mt-8 grid sm:grid-cols-3 gap-4">
        ${links.map((l) => `
        <a href="${l.href}" class="group rounded-xl border border-border bg-card p-5 hover:border-primary/30 hover:shadow-card transition">
          <span class="font-bold text-primary group-hover:underline">${l.label}</span>
          <p class="mt-2 text-sm text-muted-foreground leading-relaxed">${l.desc}</p>
        </a>`).join('')}
      </div>
    </div>`;

  const faq = main.querySelector('[data-faq]');
  const enriched = main.querySelector('#enriched-sections');
  const anchor = faq || enriched;
  if (anchor) main.insertBefore(section, anchor);
  else main.appendChild(section);
}

function initSeoOnPage() {
  applySeoContent();
  fixSeoImageAlts();
  renderSeoBreadcrumbs();
  renderSeoInternalLinks();
}
