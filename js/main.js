/* eslint-disable no-unused-vars */
const NAV = [
  { href: 'index.html', label: 'Home', exact: true },
  { href: 'about.html', label: 'About' },
  { href: 'sda-housing.html', label: 'SDA Housing' },
  { href: 'sda-properties.html', label: 'Properties' },
  { href: 'participants.html', label: 'Participants' },
  { href: 'support-coordinators.html', label: 'Support Coordinators' },
  { href: 'resources.html', label: 'Resources' },
  { href: 'contact.html', label: 'Contact' },
];

function asset(path) {
  const base = document.documentElement.dataset.base || '.';
  return `${base}/${path}`.replace(/\/\.\//g, '/').replace(/([^:]\/)\/+/g, '$1');
}

function currentPage() {
  const p = window.location.pathname.split('/').pop() || 'index.html';
  return p === '' ? 'index.html' : p;
}

function isNavActive(n, page) {
  if (n.exact) return page === n.href || page === '';
  if (n.href === 'sda-properties.html') {
    return page === n.href || page.startsWith('property-');
  }
  return page === n.href;
}

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  const page = currentPage();
  const navLinks = NAV.map((n) => {
    const active = isNavActive(n, page);
    return `<a href="${n.href}" class="nav-link px-3 py-2 text-[13px] font-semibold text-foreground/75 rounded-md hover:text-primary hover:bg-secondary transition-colors${active ? ' active text-primary bg-secondary' : ''}">${n.label}</a>`;
  }).join('');
  const mobileLinks = NAV.map((n) => {
    const active = isNavActive(n, page);
    return `<a href="${n.href}" class="mobile-nav-link px-3 py-3 text-base font-semibold text-foreground rounded-md hover:bg-secondary hover:text-primary transition-colors${active ? ' bg-secondary text-primary' : ''}">${n.label}</a>`;
  }).join('');
  el.innerHTML = `
    <header class="site-header-bar">
      <div class="container-x flex items-center justify-between gap-3">
        <a href="index.html" class="flex items-center shrink-0 min-w-0" aria-label="Indus Ability — SDA home">
          <img src="${asset('assets/logo-header.png')}" alt="Indus Ability — NDIS SDA Provider" class="h-14 w-auto max-w-[11rem] object-contain sm:h-16 sm:max-w-none md:h-[4.25rem] lg:h-[4.5rem]" width="180" height="155" />
        </a>
        <nav class="hidden xl:flex items-center gap-0.5" aria-label="Main">${navLinks}</nav>
        <div class="hidden xl:flex items-center gap-3 shrink-0">
          <a href="${sitePhoneTel()}" class="flex items-center gap-2 text-sm font-semibold text-primary-deep whitespace-nowrap">${icon('phone', 'h-4 w-4')} ${sitePhoneDisplay()}</a>
          <a href="sda-properties.html" class="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground shadow-elegant hover:opacity-95 transition whitespace-nowrap">Find a Home</a>
        </div>
        <button type="button" id="mobile-menu-btn" class="xl:hidden p-2 rounded-md text-foreground shrink-0" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}</button>
      </div>
    </header>
    <div id="mobile-menu-backdrop" class="mobile-nav-backdrop xl:hidden hidden" aria-hidden="true"></div>
    <nav id="mobile-menu" class="mobile-nav-panel xl:hidden hidden" aria-label="Mobile">
      <div class="container-x py-4 pb-8 flex flex-col gap-1">
        <a href="${sitePhoneTel()}" class="mobile-nav-link flex items-center gap-2 px-3 py-3 text-base font-semibold rounded-md bg-secondary text-primary">${icon('phone', 'h-5 w-5')} ${sitePhoneDisplay()}</a>
        ${mobileLinks}
        <a href="sda-properties.html" class="mt-2 inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-foreground">Find a Home</a>
        <a href="contact.html" class="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-bold text-primary">Enquire Now</a>
      </div>
    </nav>`;
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  const year = new Date().getFullYear();
  el.innerHTML = `
    <footer class="mt-10 md:mt-24 bg-primary-deep text-white/85">
      <div class="container-x py-8 md:py-16 grid gap-6 md:gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="bg-white inline-flex p-3 rounded-xl">
            <img src="${asset('assets/logo.png')}" alt="Indus Ability" class="h-14 w-auto" width="120" height="108" />
          </div>
          <p class="mt-5 text-sm leading-relaxed text-white/70"><strong class="text-white">Indus Ability</strong> is a registered NDIS Specialist Disability Accommodation (SDA) provider delivering purpose-built, accessible homes across Australia.</p>
          <p class="mt-3 text-sm italic text-accent">Empowering Independence Through Exceptional SDA Housing.</p>
          <div class="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook" class="h-9 w-9 rounded-full bg-white/10 hover:bg-accent hover:text-accent-foreground grid place-items-center">${icon('facebook', 'h-4 w-4')}</a>
            <a href="#" aria-label="Instagram" class="h-9 w-9 rounded-full bg-white/10 hover:bg-accent hover:text-accent-foreground grid place-items-center">${icon('instagram', 'h-4 w-4')}</a>
            <a href="#" aria-label="LinkedIn" class="h-9 w-9 rounded-full bg-white/10 hover:bg-accent hover:text-accent-foreground grid place-items-center">${icon('linkedin', 'h-4 w-4')}</a>
          </div>
        </div>
        <div>
          <h3 class="text-white text-base font-bold mb-4">Quick Links</h3>
          <ul class="space-y-2 text-sm">
            <li><a href="index.html" class="hover:text-accent">Home</a></li>
            <li><a href="about.html" class="hover:text-accent">About Us</a></li>
            <li><a href="sda-housing.html" class="hover:text-accent">SDA Housing</a></li>
            <li><a href="sda-properties.html" class="hover:text-accent">Available Properties</a></li>
            <li><a href="participants.html" class="hover:text-accent">Participants</a></li>
            <li><a href="support-coordinators.html" class="hover:text-accent">Support Coordinators</a></li>
            <li><a href="families-carers.html" class="hover:text-accent">Families &amp; Carers</a></li>
            <li><a href="resources.html" class="hover:text-accent">Resources</a></li>
            <li><a href="contact.html" class="hover:text-accent">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white text-base font-bold mb-4">SDA Categories</h3>
          <ul class="space-y-2 text-sm">
            <li><a href="sda-explained.html#high-physical-support" class="hover:text-accent">High Physical Support</a></li>
            <li><a href="sda-explained.html#fully-accessible" class="hover:text-accent">Fully Accessible</a></li>
            <li><a href="sda-explained.html#improved-liveability" class="hover:text-accent">Improved Liveability</a></li>
            <li><a href="sda-explained.html#robust" class="hover:text-accent">Robust Housing</a></li>
          </ul>
          <h3 class="text-white text-base font-bold mt-6 mb-3">Compliance</h3>
          <ul class="space-y-2 text-sm text-white/65">
            <li><a href="privacy-policy.html" class="hover:text-accent">Privacy Policy</a></li>
            <li><a href="terms-and-conditions.html" class="hover:text-accent">Terms &amp; Conditions</a></li>
            <li><a href="contact.html" class="hover:text-accent">Accessibility Enquiries</a></li>
            <li><a href="about.html" class="hover:text-accent">NDIS Registration</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white text-base font-bold mb-4">Get in Touch</h3>
          <ul class="space-y-3 text-sm">
            <li class="flex gap-3">${icon('phone', 'h-4 w-4 text-accent shrink-0 mt-0.5')}<a href="${sitePhoneTel()}" class="hover:text-accent">${sitePhoneDisplay()}</a></li>
            <li class="flex gap-3">${icon('mail', 'h-4 w-4 text-accent shrink-0 mt-0.5')}<a href="mailto:${(window.SITE_CONFIG && window.SITE_CONFIG.leadsEmail) || 'info@indusability.com'}" class="hover:text-accent">${(window.SITE_CONFIG && window.SITE_CONFIG.leadsEmailDisplay) || 'Info@indusability.com'}</a></li>
            <li class="flex gap-3">${icon('mapPin', 'h-4 w-4 text-accent shrink-0 mt-0.5')} Servicing VIC, NSW, QLD, SA &amp; WA</li>
          </ul>
          <form class="mt-5 newsletter-form">
            <label class="text-xs font-semibold text-white/70 uppercase tracking-wider">Newsletter</label>
            <div class="mt-2 flex gap-2 newsletter-row">
              <input type="email" required placeholder="Email address" class="flex-1 rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-accent min-w-0" />
              <button type="submit" class="rounded-md bg-accent px-3 py-2 text-xs font-bold text-accent-foreground shrink-0">Join</button>
            </div>
          </form>
        </div>
      </div>
      <div class="border-t border-white/10">
        <div class="container-x py-4 md:py-6 flex flex-col md:flex-row gap-2 md:gap-3 items-center justify-between text-xs text-white/60">
          <p>© ${year} Indus Ability — Specialist Disability Accommodation. All rights reserved.</p>
          <p>NDIS Registered SDA Provider · ABN 00 000 000 000</p>
        </div>
      </div>
    </footer>`;
}

function renderStickyCta() {
  const el = document.getElementById('sticky-cta');
  if (!el) return;
  el.innerHTML = `
    <div class="sticky-cta-cluster fixed z-40 flex flex-col gap-2 print:hidden">
      <a href="${sitePhoneTel()}" aria-label="Call Indus Ability" class="sticky-cta-btn inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-3 text-sm font-bold shadow-elegant hover:-translate-y-0.5 transition whitespace-nowrap">${icon('phone', 'h-4 w-4')} Call Us</a>
      <a href="contact.html" aria-label="Enquire about SDA housing" class="sticky-cta-btn inline-flex items-center justify-center gap-2 rounded-full bg-accent text-accent-foreground px-4 py-3 text-sm font-bold shadow-elegant hover:-translate-y-0.5 transition whitespace-nowrap">${icon('messageSquare', 'h-4 w-4')} Enquire</a>
    </div>`;
}

function closeMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  if (!btn || !menu) return;
  menu.classList.add('hidden');
  backdrop?.classList.add('hidden');
  backdrop?.setAttribute('aria-hidden', 'true');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = icon('menu');
  document.body.classList.remove('mobile-nav-open');
  document.body.style.overflow = '';
}

function openMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  if (!btn || !menu) return;
  menu.classList.remove('hidden');
  backdrop?.classList.remove('hidden');
  backdrop?.setAttribute('aria-hidden', 'false');
  btn.setAttribute('aria-expanded', 'true');
  btn.innerHTML = icon('x');
  document.body.classList.add('mobile-nav-open');
  document.body.style.overflow = 'hidden';
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    if (menu.classList.contains('hidden')) openMobileMenu();
    else closeMobileMenu();
  });
  backdrop?.addEventListener('click', () => closeMobileMenu());
  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => closeMobileMenu());
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.classList.contains('hidden')) closeMobileMenu();
  });
}

function initMobileEnhancements() {
  document.querySelectorAll('[data-filter-cat]').forEach((btn) => {
    const row = btn.parentElement;
    if (row && !row.classList.contains('filter-scroll') && !row.classList.contains('resource-filters')) {
      row.classList.add('filter-scroll');
    }
  });

  const propNav = document.querySelector('main nav.sticky .container-x');
  if (propNav && propNav.querySelector('a[href="#about"]')) {
    propNav.classList.add('prop-subnav');
    propNav.parentElement?.classList.add('prop-subnav-wrap');
  }

  const propHero = document.querySelector('main > section .overflow-hidden');
  if (propHero && document.getElementById('prop-name')) {
    propHero.classList.add('prop-hero');
  }

  document.querySelectorAll('iframe[src*="google.com/maps"]').forEach((frame) => {
    frame.classList.add('map-embed');
  });

  document.querySelectorAll('.tabular-nums').forEach((el) => {
    if (!/\btext-(5|6)xl\b/.test(el.className)) return;
    el.classList.add('impact-stat-num');
    const cell = el.closest('.group') || el.parentElement;
    if (cell) cell.classList.add('impact-stat-cell');
  });
}

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const show = (el) => {
    const delay = parseInt(el.dataset.delay || '0', 10);
    setTimeout(() => el.classList.add('is-visible'), delay);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        show(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) show(el);
    else io.observe(el);
  });
}

function initForms() {
  if (typeof initLeadForms === 'function') initLeadForms();
}

function initResourceFilter() {
  const buttons = document.querySelectorAll('[data-filter-cat]');
  const articles = document.querySelectorAll('[data-article-cat]');
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filterCat;
      buttons.forEach((b) => {
        b.classList.toggle('border-primary', b === btn);
        b.classList.toggle('text-primary', b === btn);
      });
      articles.forEach((a) => {
        const show = cat === 'All' || a.dataset.articleCat === cat;
        a.classList.toggle('hidden', !show);
      });
    });
  });
}

function renderFaqSections() {
  const faqPages = window.faqsByPage;
  if (!faqPages) return;
  const surfaceSlugs = new Set(['about', 'contact', 'support-coordinators', 'participants', 'resources', 'sda-housing', 'sda-properties', 'sda-explained', 'eligibility', 'families-carers', 'for-providers', 'locations', 'news', 'our-impact', 'our-process', 'property']);
  const ctaBySlug = {
    about: 'Ask the experts',
    contact: 'Ask Your Question',
    'support-coordinators': 'Ask the team',
    participants: 'Ask our specialist',
    resources: 'Ask Your Question',
    eligibility: 'Get eligibility help',
    'families-carers': 'Talk to our team',
    'for-providers': 'Partner with us',
  };
  const faqImagesBySlug = {
    home: ['assets/sda-hero.jpg', 'assets/lifestyle-participant.jpg', 'assets/sda-interior.jpg'],
    about: ['assets/sda-interior.jpg', 'assets/lifestyle-community.jpg', 'assets/sda-bathroom.jpg'],
    contact: ['assets/lifestyle-support.jpg', 'assets/property-kitchen.jpg', 'assets/lifestyle-community.jpg'],
    'support-coordinators': ['assets/lifestyle-support.jpg', 'assets/property-exterior.jpg', 'assets/property-bedroom.jpg'],
    participants: ['assets/lifestyle-participant.jpg', 'assets/lifestyle-smarthome.jpg', 'assets/sda-bathroom.jpg'],
    'families-carers': ['assets/lifestyle-community.jpg', 'assets/property-living.jpg', 'assets/lifestyle-support.jpg'],
    eligibility: ['assets/sda-bathroom.jpg', 'assets/property-bedroom.jpg', 'assets/sda-interior.jpg'],
    'sda-explained': ['assets/sda-hero.jpg', 'assets/property-kitchen.jpg', 'assets/property-living.jpg'],
    'sda-housing': ['assets/sda-interior.jpg', 'assets/property-bedroom.jpg', 'assets/property-exterior.jpg'],
    'sda-properties': ['assets/property-exterior.jpg', 'assets/property-kitchen.jpg', 'assets/property-living.jpg'],
    resources: ['assets/property-floorplan.jpg', 'assets/sda-bathroom.jpg', 'assets/lifestyle-smarthome.jpg'],
    locations: ['assets/property-exterior.jpg', 'assets/property-living.jpg', 'assets/property-kitchen.jpg'],
    news: ['assets/property-exterior.jpg', 'assets/property-bedroom.jpg', 'assets/lifestyle-participant.jpg'],
    'our-impact': ['assets/lifestyle-community.jpg', 'assets/sda-interior.jpg', 'assets/lifestyle-participant.jpg'],
    'our-process': ['assets/lifestyle-smarthome.jpg', 'assets/property-bedroom.jpg', 'assets/sda-bathroom.jpg'],
    'for-providers': ['assets/lifestyle-support.jpg', 'assets/property-living.jpg', 'assets/lifestyle-community.jpg'],
    property: ['assets/property-living.jpg', 'assets/property-kitchen.jpg', 'assets/property-bedroom.jpg'],
  };
  const defaultFaqImages = ['assets/sda-hero.jpg', 'assets/sda-interior.jpg', 'assets/lifestyle-participant.jpg'];

  document.querySelectorAll('[data-faq]').forEach((container) => {
    const slug = container.dataset.faq;
    const list = (faqPages[slug] || faqPages.home || []).slice(0, 10);
    const sectionBg = container.dataset.faqBg === 'surface' || surfaceSlugs.has(slug) ? ' bg-surface' : '';
    const intro = container.dataset.faqIntro || (slug === 'about'
      ? 'From our founding story to how we work with participants and partners — here are the questions people ask about Indus Ability.'
      : slug === 'contact'
        ? 'Common questions about getting in touch, response times and how we handle your enquiry.'
        : "Whether you're a participant, family member or support coordinator — here are the things people ask us every week.");
    const ctaLabel = container.dataset.faqCta || ctaBySlug[slug] || 'Ask Your Question';
    const imgs = faqImagesBySlug[slug] || defaultFaqImages;
    const [heroImg, thumbA, thumbB] = imgs;

    const items = list.map((f, i) => `
      <details class="faq-item group"${i === 0 ? ' open' : ''}>
        <summary class="faq-item__summary">
          <span class="faq-item__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="faq-item__question">${f.q}</span>
          <span class="faq-item__toggle" aria-hidden="true">+</span>
        </summary>
        <p class="faq-item__answer">${f.a}</p>
      </details>`).join('');

    container.innerHTML = `
      <section class="faq-section py-12 sm:py-20 md:py-28${sectionBg}" id="faq">
        <div class="container-x relative">
          <div class="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div class="lg:col-span-5 reveal lg:sticky lg:top-28">
              <div class="faq-mosaic mb-8">
                <figure class="faq-mosaic__hero">
                  <img src="${asset(heroImg)}" alt="Indus Ability SDA home" loading="lazy" width="800" height="450" />
                </figure>
                <figure class="faq-mosaic__thumb">
                  <img src="${asset(thumbA)}" alt="Accessible SDA living space" loading="lazy" width="400" height="400" />
                </figure>
                <figure class="faq-mosaic__thumb">
                  <img src="${asset(thumbB)}" alt="Life in Specialist Disability Accommodation" loading="lazy" width="400" height="400" />
                </figure>
              </div>
              <span class="faq-count-badge">${icon('helpCircle', 'h-3.5 w-3.5')} ${list.length} EXPERT ANSWERS</span>
              <h2 class="mt-4 text-3xl md:text-4xl font-bold leading-tight">Questions we hear <span class="text-primary">every week.</span></h2>
              <p class="mt-4 text-muted-foreground leading-relaxed">${intro}</p>
              <div class="faq-cta-card mt-8">
                <div class="flex items-start gap-3">
                  <div class="h-10 w-10 rounded-full bg-white/15 grid place-items-center shrink-0">${icon('helpCircle', 'h-5 w-5')}</div>
                  <div>
                    <h3 class="font-bold text-base">Still have a question?</h3>
                    <p class="mt-1 text-sm text-white/80">Our housing specialists respond within one business day — no jargon, no pressure.</p>
                    <a href="contact.html" class="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground hover:opacity-95 transition">${ctaLabel} ${icon('arrowRight', 'h-4 w-4')}</a>
                  </div>
                </div>
              </div>
              <div class="faq-trust-row">
                <div class="faq-trust-pill"><strong>24hr</strong><span>Response</span></div>
                <div class="faq-trust-pill"><strong>NDIS</strong><span>Registered</span></div>
                <div class="faq-trust-pill"><strong>5</strong><span>States</span></div>
              </div>
            </div>
            <div class="lg:col-span-7 reveal" data-delay="80">
              <div class="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-2 md:p-3 shadow-card">
                <div class="faq-list">${items}</div>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    if (typeof injectFaqSchema === 'function') injectFaqSchema(slug);
    initReveal();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof initSeo === 'function') initSeo();
  renderHeader();
  renderFooter();
  renderStickyCta();
  initMobileMenu();
  initMobileEnhancements();
  initReveal();
  initForms();
  if (typeof initResourcesPage === 'function') initResourcesPage();
  else initResourceFilter();
  renderFaqSections();
  if (typeof renderEnrichedContent === 'function') renderEnrichedContent();
  if (typeof initPropertyDetail === 'function') initPropertyDetail();
  if (typeof initSeoOnPage === 'function') initSeoOnPage();
  if (typeof initChatAssistant === 'function') initChatAssistant();
  if (typeof initLeadForms === 'function') initLeadForms();
});
