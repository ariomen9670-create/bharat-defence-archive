# BHARAT DEFENCE ARCHIVE — Digital Defence Museum & Complete Equipment Archive

An independent educational digital museum uniting India’s Armed Forces heritage, **Defence Science & Innovation**, **Heroes of Bharat**, **Interactive History Timeline (1947–2026)**, verified curated news, and the complete **66-platform equipment catalogue** organised into clean nested sub-categories — built to run statically on **GitHub Pages**.

> **Disclaimer:** Bharat Defence Archive is independently created for public education and historical awareness. Official SVG emblems of the Indian Army, Indian Air Force, Indian Navy, and ISRO appear solely for educational archive identification. This site is **not** affiliated with, endorsed by, or representing the Government of India, the Ministry of Defence, or the Indian Armed Forces.

## Highlights

- **Preserved WebGL Curved-Gallery Hero with Category Drill-Down (`index.html`)** — Keeps the original 100vh Three.js r128 curved gallery motion engine, glass-rim refraction, RGB dispersion, spinning 3D cross, scrambling title, LIST/GRID morph, and scroll inertia intact. Now showcases 10 clean **Category Cards** (`Indian Army`, `Indian Air Force`, `Indian Navy`, `Defence Science`, `Equipment`, `Heroes`, `Timeline`, `Curated News`, `Sources`, `About`) with real official emblems; clicking any card opens a nested **sub-category drill-down menu** with the 5×7 block-reveal animation.
- **Service Archives with Nested Sub-Categories (`pages/army.html`, `pages/airforce.html`, `pages/navy.html`)** — Real official SVG emblems, clean 2-mode switcher (`Equipment by Category` vs `Overview, Traditions & HADR`), uncluttered sub-category card selector → focused platform grid, plus full institutional overviews (commands, milestones, traditions, HADR relief, personalities, and science explainers).
- **Full Equipment Catalogue (`pages/equipment.html`)** — All **66/66 photographed** platforms (`Army 45 · Air Force 11 · Navy 10`) with search, branch/category/status/maker/year filters, status badges, photo attributions, and source-linked dossiers (`?id=...`).
- **Defence Science & Innovation (`pages/science.html`)** — 8 educational domains: Aerospace Engineering, Radar & Communications, Defence Research Institutions, Satellite Technology, AI Research, Robotics & Assistive Systems, Cybersecurity Awareness, and Indigenous Innovation.
- **Heroes of Bharat (`pages/heroes.html`)** — **14/14 profiles with real licensed portraits** across Military Leaders, Gallantry Award Recipients, Defence Scientists, National Contributors, and UN Peacekeepers.
- **Interactive History Timeline (`pages/history.html`)** — 25 milestones (1947–2026) filterable by decade and category, vertical/horizontal toggle, UN Peacekeeping, Gallantry Awards, Defence Days, and official joining portals.
- **Curated News & Updates (`pages/news.html`)** — Verified static archive across 6 categories with official PIB/MoD source links and verified X handles.
- **Global Search (`pages/search.html` & `/` / `Ctrl+K`)** — Searches all 66 equipment entries, science domains, history, personalities, institutions, articles, and curated news.
- **Museum Features** — Dark/Light theme (`localStorage`), bookmarks drawer (`localStorage`), reading progress bar, back-to-top button, breadcrumbs, related reading, custom `404.html`, and transparent attribution table (`pages/sources.html`).

## Run Locally

```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.
