# Design reference screenshots

Visual targets for the static HTML conversion. Compare each PNG side-by-side with the matching page when reviewing layout.

| Screenshot | Static HTML page |
|------------|------------------|
| `home.png` | `index.html` |
| `about.png` | `about.html` |
| `contact.png` | `contact.html` |
| `sda-housing.png` | `sda-housing.html` |
| `sda-properties.png` | `sda-properties.html` |
| `participants.png` | `participants.html` |
| `support-coordinators.png` | `support-coordinators.html` |
| `resources.png` | `resources.html` |

## Pages without a screenshot yet

These were converted from the React source but no design image was provided:

- `sda-explained.html`
- `families-carers.html`
- `for-providers.html`
- `eligibility.html`
- `locations.html`
- `news.html`
- `our-impact.html`
- `our-process.html`
- `property-*.html` (6 property detail pages)

## Design tokens (from React `styles.css`)

| Token | Value |
|-------|-------|
| Primary | `#0F4C81` |
| Primary deep | `#0A3760` |
| Accent | `#F6A623` |
| Background | `#F8FAFC` |
| Surface | `#EEF3F9` |
| Muted text | `#64748B` |
| Display font | Poppins |
| Body font | Inter |

## Checklist when comparing to screenshots

- [ ] Header: logo, nav links, phone, orange “Find a Home” CTA
- [ ] Active nav state on current page (blue pill background)
- [ ] Hero: eyebrow label, italic emphasis in `<em>`, overlay on image heroes
- [ ] Section spacing (`py-20 md:py-28`)
- [ ] FAQ: numbered accordion, first item open, `+` rotates on open
- [ ] Footer: 4 columns, newsletter, social icons
- [ ] Sticky CTA: “Call Us” + “Enquire Now” bottom-right
- [ ] Images in `assets/` folder loaded correctly
