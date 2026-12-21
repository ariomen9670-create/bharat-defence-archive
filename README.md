# BHARAT DEFENCE ARCHIVE — Indian Defence Information & Technology Portal

A responsive, frontend-only defence research portal pairing a **full-screen 100vh WebGL curved-gallery glass-rim hub** (built with Three.js r128 and custom GLSL shaders) with a modular multi-page Indian Defence archive covering the Indian Army, Indian Air Force, Indian Navy, Equipment Search & Filters, Military History, Upcoming Defence Projects, and labelled Demo News templates.

## Key Features

### 1. WebGL Curved-Gallery Hub (`index.html`)
- **Fixed 100vh stage** on obsidian field (`#0f0e14`) using JetBrains Mono.
- **Infinite "smile" band** of 10 featured Indian defence poster cards (3 copies = 30 meshes), per-vertex curved top edge and stepped bottom edge (`PlaneGeometry(1,1,48,1)`).
- **Card fragment shader**: real-pixel SDF rounded corners (`4.8%` radius), **5×7 block-reveal glitch**, pixelated reveal edge, hover brighten (`+8%`) & scale (`+1.5%`).
- **Glass-rim post-process shader** (`WebGLRenderTarget` → full-screen quad): rounded-rect viewport SDF, inward refraction, 5-tap RGB chromatic dispersion (`1.06 / 1.00 / 0.94`), and three independent drifting R/G/B edge light patches tinted with a desaturated lavender carrier.
- **Scroll-driven inertia** (wheel, drag, arrow keys — zero idle drift, zero snapping), **scrambling monospace title**, 1px rule with sliding tick, and a procedural **spinning 3D cross** that accelerates with scroll speed (click to jump 3–6 systems ahead).
- **LIST/GRID morph**, **WebAudio square-wave SFX toggle**, **5-preset background tint lerp** (`BLACK`, `RED`, `GREEN`, `YELLOW`, `BLUE`), and **2-column detail overlay** with clip-path inset animation and vanishing 5×7 dark-block grid.

### 2. Multi-Page Defence Research Archive (`pages/*.html`)
- `pages/army.html` — Indian Army (12 subcategories + active platform dossiers)
- `pages/airforce.html` — Indian Air Force (9 subcategories + active platform dossiers)
- `pages/navy.html` — Indian Navy (10 subcategories + active platform dossiers)
- `pages/equipment.html` — Working **search, service filter, category filter, manufacturer filter, introduction year filter, alphabetical sort**, and dedicated equipment dossier detail view (`?id=<id>`)
- `pages/history.html` — Historical timeline (1947–48, 1961, 1962, 1965, 1971, 1984 Operation Meghdoot, 1999 Kargil War) + UN peacekeeping heritage
- `pages/news.html` — Publicly announced upcoming defence programmes (distinguishing confirmed R&D vs procurement/concepts) + clearly labelled `[DEMO SAMPLE]` news template feed with category filtering
- `pages/about.html` — Editorial standards, primary public source list, media attribution, and backend-ready migration plan

## Folder Structure

```text
bharat-defence-archive/
├── index.html
├── pages/
│   ├── army.html
│   ├── airforce.html
│   ├── navy.html
│   ├── equipment.html
│   ├── history.html
│   ├── news.html
│   └── about.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── data.js       # Centralized JSON-ready data store
│   ├── gallery.js    # Three.js r128 WebGL curved gallery & glass-rim shader
│   ├── main.js       # Shared multi-page UI & responsive nav
│   └── filters.js    # Search, filters, sorting & dossier rendering
├── assets/
│   └── images/       # Cohesive vertical defence poster assets
└── README.md
```

## How to Run Locally

Because the WebGL gallery loads local poster textures into WebGL, serve the folder over HTTP (do not open `index.html` via `file://`):

```bash
cd bharat-defence-archive
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Future Backend Readiness

All content lives in `js/data.js` (`window.BDA_DATA`). Replace direct reads with async `fetch()` calls to your backend REST/GraphQL endpoints when adding a database, CMS, live news API, user authentication, bookmarks, or admin dashboard.

## Sources & Attribution

- Equipment and historical summaries reference publicly available disclosures from MoD India, PIB India, DRDO, HAL, MDL, Cochin Shipyard, AVNL, BEL, BDL, Indian Army, Indian Air Force, Indian Navy, and UN Peacekeeping records.
- `assets/images/pinaka.jpg` is adapted from the official DRDO / PIB Guided Pinaka test photograph via Wikimedia Commons (Government Open Data License – India).
- All news cards on `pages/news.html` are explicitly labelled demo templates with no fabricated breaking news.
