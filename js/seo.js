/* eslint-disable no-unused-vars */
function seoPageKey() {
  const p = window.location.pathname.split('/').pop() || 'index.html';
  return p === '' ? 'index.html' : p;
}

function seoAbsUrl(path) {
  const site = window.SITE_SEO || {};
  const base = (site.url || '').replace(/\/$/, '');
  const clean = String(path).replace(/^\.\//, '');
  return `${base}/${clean}`;
}

function seoSetMeta(name, content, isProperty) {
  if (!content) return;
  const attr = isProperty ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function seoSetLink(rel, href, extra) {
  if (!href) return;
  const selector = extra
    ? `link[rel="${rel}"][${extra.key}="${extra.value}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) el.setAttribute(extra.key, extra.value);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function seoInjectJsonLd(data) {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  script.dataset.seoSchema = 'true';
  document.head.appendChild(script);
}

function seoPropertyConfig(slug, prop) {
  const suburb = prop.suburb;
  const state = prop.state;
  const cat = prop.category;
  return {
    title: `${prop.name} | ${cat} SDA ${suburb} ${state} — Indus Ability`,
    description: `${cat} Specialist Disability Accommodation in ${suburb}, ${state}. ${prop.bedrooms}-bed ${prop.buildType.toLowerCase()} — ${prop.shortDescription || 'Register interest with Indus Ability NDIS SDA provider.'}`.slice(0, 160),
    keywords: `SDA ${suburb}, ${cat} SDA ${state}, NDIS housing ${suburb}, disability accommodation ${state}, ${prop.name}`,
    focusKeyphrase: `${cat} SDA ${suburb}`,
    breadcrumbs: [
      { name: 'Home', url: 'index.html' },
      { name: 'SDA Properties', url: 'sda-properties.html' },
      { name: prop.name, url: `property-${slug}.html` },
    ],
    ogType: 'website',
  };
}

function initSeo() {
  const site = window.SITE_SEO;
  const page = seoPageKey();
  const isProperty = page.startsWith('property-') && page.endsWith('.html');
  let config = (window.PAGE_SEO && window.PAGE_SEO[page]) || {};

  if (isProperty && typeof getProperty === 'function') {
    const slug = page.replace(/^property-/, '').replace(/\.html$/, '');
    const prop = getProperty(slug);
    if (prop) config = seoPropertyConfig(slug, prop);
  }

  const canonical = seoAbsUrl(page);
  const title = config.title || document.title;
  const description = config.description || '';

  document.title = title;
  document.documentElement.lang = 'en-AU';

  seoSetMeta('description', description);
  if (config.keywords) seoSetMeta('keywords', config.keywords);
  seoSetMeta('robots', config.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  seoSetMeta('author', site.name);
  seoSetMeta('geo.region', 'AU');
  seoSetMeta('geo.placename', 'Australia');
  seoSetMeta('language', 'English');

  seoSetMeta('og:title', title, true);
  seoSetMeta('og:description', description, true);
  seoSetMeta('og:url', canonical, true);
  seoSetMeta('og:type', config.ogType || 'website', true);
  seoSetMeta('og:image', site.ogImage, true);
  seoSetMeta('og:image:width', '1920', true);
  seoSetMeta('og:image:height', '1080', true);
  seoSetMeta('og:image:alt', `${site.name} — NDIS Specialist Disability Accommodation provider Australia`, true);
  seoSetMeta('og:site_name', site.name, true);
  seoSetMeta('og:locale', 'en_AU', true);

  seoSetMeta('twitter:card', 'summary_large_image');
  seoSetMeta('twitter:title', title);
  seoSetMeta('twitter:description', description);
  seoSetMeta('twitter:image', site.ogImage);

  seoSetLink('canonical', canonical);
  seoSetLink('alternate', canonical, { key: 'hreflang', value: 'en-AU' });
  seoSetLink('alternate', canonical, { key: 'hreflang', value: 'x-default' });

  seoInjectJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: { '@type': 'ImageObject', url: site.logo },
    image: site.ogImage,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    taxID: site.abn,
    areaServed: site.areaServed.map((r) => ({ '@type': 'AdministrativeArea', name: r })),
    sameAs: site.sameAs,
    knowsAbout: [
      'Specialist Disability Accommodation',
      'NDIS housing',
      'High Physical Support SDA',
      'Fully Accessible SDA',
      'Improved Liveability SDA',
      'Robust SDA',
    ],
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: site.phone,
      email: site.email,
      contactType: 'customer service',
      areaServed: 'AU',
      availableLanguage: ['English'],
    }],
  });

  seoInjectJsonLd({
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${site.url}/#localbusiness`,
    name: site.name,
    url: site.url,
    image: site.ogImage,
    logo: site.logo,
    telephone: site.phone,
    email: site.email,
    priceRange: '$$',
    address: { '@type': 'PostalAddress', addressCountry: 'AU', addressRegion: 'Victoria' },
    areaServed: site.areaServed.map((r) => ({ '@type': 'AdministrativeArea', name: r })),
    description: 'Registered NDIS Specialist Disability Accommodation (SDA) provider',
    parentOrganization: { '@id': `${site.url}/#organization` },
  });

  seoInjectJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { '@id': `${site.url}/#organization` },
    inLanguage: 'en-AU',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/sda-properties.html?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  });

  seoInjectJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@type': 'Thing', name: 'Specialist Disability Accommodation' },
    inLanguage: 'en-AU',
    breadcrumb: config.breadcrumbs ? { '@id': `${canonical}#breadcrumb` } : undefined,
  });

  if (config.breadcrumbs && config.breadcrumbs.length) {
    seoInjectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: config.breadcrumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
        item: seoAbsUrl(crumb.url),
      })),
    });
  }

  seoInjectJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${site.url}/#sda-service`,
    name: 'Specialist Disability Accommodation (SDA)',
    provider: { '@id': `${site.url}/#organization` },
    areaServed: 'AU',
    serviceType: 'NDIS Specialist Disability Accommodation',
    description: 'Purpose-built, NDIS-certified disability housing including High Physical Support, Fully Accessible, Improved Liveability and Robust design categories.',
    audience: { '@type': 'Audience', audienceType: 'NDIS participants with extreme functional impairment or very high support needs' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'SDA Design Categories',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'High Physical Support SDA' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fully Accessible SDA' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Improved Liveability SDA' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Robust SDA' } },
      ],
    },
  });

  if (page === 'index.html') {
    seoInjectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${site.url}/#homepage`,
      url: site.url,
      name: title,
      description,
      primaryImageOfPage: site.ogImage,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['main h1', 'main section:first-of-type p'],
      },
    });
  }

  if (page === 'contact.html') {
    seoInjectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Indus Ability — SDA Enquiries',
      url: canonical,
      description,
      mainEntity: { '@id': `${site.url}/#organization` },
    });
  }

  if (page === 'our-process.html') {
    seoInjectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to get Specialist Disability Accommodation with Indus Ability',
      description: 'Six-step participant-centred SDA process from enquiry to move-in.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Listen', text: 'Understand participant needs, NDIS plan, goals and support circle.' },
        { '@type': 'HowToStep', position: 2, name: 'Locate', text: 'Identify suburbs and communities matching lifestyle and clinical needs.' },
        { '@type': 'HowToStep', position: 3, name: 'Design', text: 'Co-design accessible SDA homes to the NDIS SDA Design Standard.' },
        { '@type': 'HowToStep', position: 4, name: 'Build', text: 'Construct and independently certify the Specialist Disability Accommodation dwelling.' },
        { '@type': 'HowToStep', position: 5, name: 'Match & Move', text: 'Shortlist properties, arrange tours, align housemates and coordinate move-in.' },
        { '@type': 'HowToStep', position: 6, name: 'Sustain', text: 'Ongoing tenancy management, maintenance and participant housing support.' },
      ],
    });
  }

  if (page === 'eligibility.html') {
    seoInjectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to check SDA eligibility under the NDIS',
      description: 'Steps to determine if you may qualify for Specialist Disability Accommodation funding in Australia.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Confirm NDIS participation', text: 'You must be an NDIS participant with an active plan.' },
        { '@type': 'HowToStep', position: 2, name: 'Gather clinical evidence', text: 'Obtain an OT functional assessment and allied health reports.' },
        { '@type': 'HowToStep', position: 3, name: 'Demonstrate housing need', text: 'Show extreme functional impairment or very high support needs that standard housing cannot meet.' },
        { '@type': 'HowToStep', position: 4, name: 'Request SDA in your plan', text: 'Submit evidence to the NDIA at plan review or via change of circumstances.' },
        { '@type': 'HowToStep', position: 5, name: 'Match to an SDA home', text: 'Once funded, work with Indus Ability to find a certified SDA property.' },
      ],
    });
  }

  if (page === 'sda-properties.html' && typeof properties !== 'undefined' && properties.length) {
    seoInjectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Indus Ability SDA Properties Australia',
      description: 'Specialist Disability Accommodation properties available and coming soon from Indus Ability.',
      numberOfItems: properties.length,
      itemListElement: properties.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: seoAbsUrl(`property-${p.slug}.html`),
        name: `${p.name} — ${p.category} SDA, ${p.suburb} ${p.state}`,
      })),
    });
  }

  if (isProperty && typeof getProperty === 'function') {
    const slug = page.replace(/^property-/, '').replace(/\.html$/, '');
    const prop = getProperty(slug);
    if (prop) {
      seoInjectJsonLd({
        '@context': 'https://schema.org',
        '@type': 'Accommodation',
        name: `${prop.name} — ${prop.category} SDA`,
        description: prop.shortDescription || `${prop.category} Specialist Disability Accommodation in ${prop.suburb}, ${prop.state}`,
        url: canonical,
        image: prop.gallery && prop.gallery[0] ? seoAbsUrl(prop.gallery[0].src) : site.ogImage,
        address: {
          '@type': 'PostalAddress',
          addressLocality: prop.suburb,
          addressRegion: prop.state,
          postalCode: prop.postcode,
          addressCountry: 'AU',
        },
        numberOfRooms: prop.bedrooms,
        occupancy: { '@type': 'QuantitativeValue', value: prop.residents, unitText: 'residents' },
        amenityFeature: (prop.highlights || []).slice(0, 6).map((h) => ({
          '@type': 'LocationFeatureSpecification',
          name: h,
          value: true,
        })),
        provider: { '@id': `${site.url}/#organization` },
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          eligibleCustomerType: 'NDIS participants with SDA funding',
          areaServed: prop.state,
        },
      });
    }
  }
}

function injectFaqSchema(slug) {
  const faqs = window.faqsByPage && window.faqsByPage[slug];
  if (!faqs || !faqs.length) return;
  const site = window.SITE_SEO || {};
  seoInjectJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${site.url}/${seoPageKey()}#faq`,
    mainEntity: faqs.slice(0, 10).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });
}
