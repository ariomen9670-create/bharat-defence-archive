# BHARAT DEFENCE ARCHIVE — Digital Defence Museum & Complete Equipment Archive

[![Visit Live Site](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-2ea44f?style=flat-square&logo=github)](https://ariomen9670-create.github.io/bharat-defence-archive/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-r128-000000?style=flat-square&logo=three.js&logoColor=white)

An independent educational digital museum uniting India's Armed Forces heritage, **Defence Science & Innovation**, **Heroes of Bharat**, **Interactive History Timeline (1947–2026)**, verified curated news, and the complete **66-platform equipment catalogue** organised into clean nested sub-categories — built to run statically on **GitHub Pages**.

**Visit Site:** [https://ariomen9670-create.github.io/bharat-defence-archive/](https://ariomen9670-create.github.io/bharat-defence-archive/)

> **Disclaimer:** Bharat Defence Archive is independently created for public education and historical awareness. Official SVG emblems of the Indian Army, Indian Air Force, Indian Navy, and ISRO appear solely for educational archive identification. This site is **not** affiliated with, endorsed by, or representing the Government of India, the Ministry of Defence, or the Indian Armed Forces.

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features & Highlights](#key-features--highlights)
- [Pages & Navigation](#pages--navigation)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [How to Run the Project](#how-to-run-the-project)
- [Technical Notes & Attributions](#technical-notes--attributions)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [Author](#author)

## Project Overview

`bharat-defence-archive` expands the Bharat Defence Archive into a multi-page **Digital Defence Museum** with zero build step and zero runtime backend dependencies. All structured catalogue entries live in two browser globals:

- `js/data.js` (`window.BDA_DATA`): `66` equipment platforms (`45` Army, `11` Air Force, `10` Navy) across `18` categories, `10` gallery entries, `11` base history milestones, `8` base hero profiles, `8` official news entries, `6` upcoming projects, `6` indigenous initiatives, `6` gallantry awards, `13` defence days, `6` joining pathways, `OFFICIAL_SOCIALS`, and `54` `PHOTO_CREDITS` records.
- `js/museum-data.js` (`window.BDA_MUSEUM`): `10` category cards, `8` Defence Science & Innovation topics, `6` research institutions, `3` service education modules, `14` extended hero profiles, `25` timeline events (1947–2026), `10` curated news items across `6` thematic categories (plus `All`), `6` long-form articles, and `3` source directories.

## Key Features & Highlights

- **Preserved WebGL Curved-Gallery Hero with Category Drill-Down (`index.html`)** — Keeps the original 100vh Three.js `r128` curved gallery motion engine, glass-rim refraction, RGB dispersion, spinning 3D cross, scrambling title, LIST/GRID morph, and scroll inertia intact. Now showcases 10 clean **Category Cards** (`Indian Army`, `Indian Air Force`, `Indian Navy`, `Defence Science`, `Equipment`, `Heroes`, `Timeline`, `Curated News`, `Sources`, `About`) with real official emblems; clicking any card opens a nested **sub-category drill-down menu** with the 5×7 block-reveal animation.
- **Service Archives with Nested Sub-Categories (`pages/army.html`, `pages/airforce.html`, `pages/navy.html`)** — Real official SVG emblems, clean 2-mode switcher (`Equipment by Category` vs `Overview, Traditions & HADR`), uncluttered sub-category card selector → focused platform grid, plus full institutional overviews (commands, milestones, traditions, HADR relief, personalities, and science explainers).
- **Full Equipment Catalogue (`pages/equipment.html`)** — All **66/66 photographed** platforms (`Army 45 · Air Force 11 · Navy 10`) with search, branch/category/status/maker/year filters, status badges, photo attributions, and source-linked dossiers (`?id=...`).
- **Defence Science & Innovation (`pages/science.html`)** — 8 educational domains: Aerospace Engineering, Radar & Communications, Defence Research Institutions, Satellite Technology, AI Research, Robotics & Assistive Systems, Cybersecurity Awareness, and Indigenous Innovation.
- **Heroes of Bharat (`pages/heroes.html`)** — **14/14 profiles with real licensed portraits** across Military Leaders, Gallantry Award Recipients, Defence Scientists, National Contributors, and UN Peacekeepers.
- **Interactive History Timeline (`pages/history.html`)** — 25 milestones (1947–2026) filterable by decade and category, vertical/horizontal toggle, UN Peacekeeping, Gallantry Awards, Defence Days, and official joining portals.
- **Curated News & Updates (`pages/news.html`)** — Verified static archive across 6 categories (`Defence Policy`, `Research & Innovation`, `National Security Developments`, `Veterans' Welfare`, `Humanitarian Missions`, `Official Announcements`, plus `All`) with official PIB/MoD source links and verified X handles.
- **Global Search (`pages/search.html` & `/` / `Ctrl+K`)** — Searches all 66 equipment entries, science domains, history, personalities, institutions, articles, and curated news.
- **Museum Features** — Dark/Light theme (`localStorage`), bookmarks drawer (`localStorage`), reading progress bar, back-to-top button, breadcrumbs, related reading, custom `404.html`, and transparent attribution table (`pages/sources.html`).

## Pages & Navigation

| File | Description |
|------|-------------|
| `index.html` | 100vh WebGL curved-gallery museum hub with 10 category cards & drill-down |
| `pages/army.html` | Indian Army educational overview & nested equipment archive (45 platforms) |
| `pages/airforce.html` | Indian Air Force educational overview & nested equipment archive (11 platforms) |
| `pages/navy.html` | Indian Navy educational overview & nested equipment archive (10 platforms) |
| `pages/equipment.html` | Full 66-platform searchable/filterable equipment catalogue & dossiers (`?id=...`) |
| `pages/science.html` | Defence Science & Innovation (8 educational domains) |
| `pages/heroes.html` | Heroes of Bharat (14 profiles) |
| `pages/history.html` | Interactive History Timeline (1947–2026, 25 events) |
| `pages/news.html` | Curated News & Official Updates (10 items across 6 categories + All) |
| `pages/search.html` | Global archive search (also accessible via `/` or `Ctrl+K`) |
| `pages/sources.html` | Sources, references & photo attribution directory |
| `pages/about.html` | Mission statement & unofficial educational disclaimer |
| `404.html` | Custom static not-found page for GitHub Pages |

## Technologies Used

- **HTML5 & CSS3** — Semantic markup, Open Graph/canonical metadata, museum theming (`css/museum.css`, `css/style.css`, `css/responsive.css`)
- **Vanilla JavaScript** — Data stores (`js/data.js`, `js/museum-data.js`), filtering (`js/filters.js`), WebGL curved gallery (`js/gallery.js`), shared museum UI (`js/museum-ui.js`, `js/main.js`), `localStorage` for theme & bookmarks
- **Three.js (`r128`)** — Loaded via cdnjs for the WebGL hero carousel
- **Typography** — Google Fonts (`Cinzel`, `Inter`, `JetBrains Mono`)
- **Media Assets** — `98` original images (`assets/images/`), `98` WebP images (`assets/images-webp/`), and `5` SVG emblems (`assets/logos/`)
- **Hosting & SEO** — GitHub Pages (`main` branch, root directory), `.nojekyll`, `robots.txt`, `sitemap.xml`

## Project Structure

```text
bharat-defence-archive/
├── index.html              # WebGL curved-gallery hero & category drill-down
├── 404.html                # Custom 404 page
├── css/
│   ├── museum.css          # Digital museum layout, theme tokens & UI components
│   ├── style.css           # Core typography, cards, grids & archive styles
│   └── responsive.css      # Tablet and mobile responsive breakpoints
├── js/
│   ├── data.js             # Core equipment (66), history, news, socials & credits dataset
│   ├── museum-data.js      # Museum extensions (science, 14 heroes, 25 timeline events, articles)
│   ├── filters.js          # Multi-facet catalogue filtering
│   ├── gallery.js          # Three.js r128 curved-gallery WebGL engine
│   ├── museum-ui.js        # Theme toggle, bookmarks drawer, search overlay & museum UX
│   └── main.js             # Shared navigation & interactive handlers
├── pages/                  # 11 museum pages (army, airforce, navy, equipment, science, etc.)
├── assets/
│   ├── images/             # 98 original image assets
│   ├── images-webp/        # 98 optimized WebP assets
│   └── logos/              # 5 SVG service/agency emblems
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── robots.txt              # Search crawler rules
├── sitemap.xml             # XML sitemap
└── README.md               # Project documentation
```

## Installation & Setup

No package installation or build step is required.

```bash
git clone https://github.com/ariomen9670-create/bharat-defence-archive.git
cd bharat-defence-archive
```

## How to Run the Project

### Online (GitHub Pages)

Visit the live site:
**[https://ariomen9670-create.github.io/bharat-defence-archive/](https://ariomen9670-create.github.io/bharat-defence-archive/)**

### Locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser. Serving over HTTP ensures WebGL textures, relative paths, and local search behave cleanly without `file://` restrictions.

## Technical Notes & Attributions

- **External Network Assets:** Three.js `r128` (cdnjs) and Google Fonts (`Cinzel`, `Inter`, `JetBrains Mono`) load externally and require internet access.
- **Image & Emblem Attributions:** See [`pages/sources.html`](./pages/sources.html) and `PHOTO_CREDITS` in `js/data.js` (`54` attribution records) for Wikimedia Commons, DRDO/PIB GODL-India, and emblem credits. Individual assets remain subject to their original licenses.
- **Static Curated Data:** News items and leadership entries are curated statically in JS data files rather than fetched from a live API.

## Future Improvements

- Vendor Three.js locally to remove external CDN dependency and enable tighter Content Security Policy headers.
- Add automated link, image-path, and JSON/JS dataset validation checks (CI).
- Expand printable/exportable dossier views and progressive offline caching (Service Worker).

## Contributing

1. Fork this repository and create a branch (`git checkout -b content/your-update`).
2. Cite official public sources (PIB, MoD, DRDO, Armed Forces) for factual entries and add photo licensing details to `PHOTO_CREDITS`.
3. Open a pull request describing your changes.

## Author

**Lalit Kumar** — [@ariomen9670-create](https://github.com/ariomen9670-create)

*No license file is currently present in this repository. External photographs, portraits, and emblems remain under their respective attributions documented in `pages/sources.html`.*
