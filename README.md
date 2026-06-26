# Indus Ability — Static HTML Site

Pure **HTML5 + Tailwind CSS (CDN) + Vanilla JavaScript** conversion of the React/TanStack Start project.

## Quick start

1. Copy image assets into `assets/` (see `assets/README.md`).
2. Serve the folder with any static server, for example:

```bash
# Python
python -m http.server 8080 --directory static-site

# npx (if Node is installed)
npx serve static-site
```

3. Open `http://localhost:8080`

> Opening `index.html` directly via `file://` works for most features; a local server is recommended for consistent path resolution.

## Structure

```
static-site/
├── index.html              # Homepage
├── about.html
├── contact.html
├── sda-housing.html
├── sda-explained.html
├── sda-properties.html
├── property-*.html         # 6 property detail pages
├── participants.html
├── support-coordinators.html
├── families-carers.html
├── for-providers.html
├── eligibility.html
├── resources.html
├── locations.html
├── news.html
├── our-impact.html
├── our-process.html
├── 404.html
├── css/styles.css          # Design tokens, container-x, reveal animations
├── js/
│   ├── icons.js            # Inline SVG icons
│   ├── faqs-data.js        # FAQ content
│   ├── properties-data.js
│   ├── property-detail.js  # Property gallery & zone explorer
│   └── main.js             # Header, footer, reveal, forms, FAQ render
└── assets/                 # Images (copy from src/assets/)
```

## Features preserved

- Sticky header with mobile menu
- Scroll reveal animations (Intersection Observer)
- FAQ accordions (`<details>` + dynamic FAQ sections)
- Contact & property enquiry forms (client-side success state)
- Property photo gallery & accessibility zone explorer
- Resources category filter
- Sticky call-to-action buttons
- Responsive breakpoints (mobile / tablet / desktop)
- Indus Ability color palette & typography (Poppins + Inter)

## No frameworks

- No React, JSX, TypeScript, or build step required
- Tailwind loaded via CDN with inline `tailwind.config`
- All icons are inline SVGs in `js/icons.js`
