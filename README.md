# BHARAT DEFENCE ARCHIVE — Next-Generation Digital Defence Museum

An independent, non-operational educational digital museum exploring India’s Armed Forces heritage, **Defence Science & Innovation**, **Heroes of Bharat**, **Interactive History Timeline (1947–2026)**, verified curated news, and official institutional references — built to run statically on **GitHub Pages**.

> **Disclaimer:** Bharat Defence Archive is independently created for public education and historical awareness. It is **not** affiliated with, endorsed by, or representing the Government of India, the Ministry of Defence, or the Indian Armed Forces.

## Highlights

- **Preserved WebGL Curved-Gallery Hero (`index.html`)** — Keeps the original 100vh Three.js r128 curved gallery, glass-rim refraction, RGB dispersion, spinning 3D cross, scrambling title, LIST/GRID morph, and scroll inertia intact, paired with an editorial museum hero and smooth-scrolling museum sections below.
- **Defence Science & Innovation (`pages/science.html`)** — Replaces weapon catalogues with 8 non-operational educational domains: Aerospace Engineering, Radar & Communication Technology, Defence Research Institutions, Satellite Technology, AI Research, Robotics & Assistive Systems, Cybersecurity Awareness, and Indigenous Scientific Innovation.
- **Service Educational Overviews (`pages/army.html`, `pages/airforce.html`, `pages/navy.html`)** — Historical background, publicly documented responsibilities, command structure, milestones, service traditions, humanitarian & disaster-relief (HADR) contributions, notable personalities, and science explainers.
- **Heroes of Bharat (`pages/heroes.html`)** — 14 verified profiles across Military Leaders, Gallantry Award Recipients, Defence Scientists, National Contributors, and Peacekeeping & Humanitarian Contributors.
- **Interactive History Timeline (`pages/history.html`)** — 25 milestones (1947–2026) filterable by decade and category with vertical/horizontal layout toggle, plus UN Peacekeeping, Gallantry Awards, Defence Days, and official joining portals.
- **Curated News & Updates (`pages/news.html`)** — Clearly labelled curated static archive across 6 themes (`Defence Policy`, `Research & Innovation`, `National Security Developments`, `Veterans' Welfare`, `Humanitarian Missions`, `Official Announcements`) with official source links and verified X handles.
- **Global Archive Search (`pages/search.html`) & Modal (`/` or `Ctrl+K`)** — Searches articles, historical events, personalities, science domains, institutions, and curated news.
- **Museum Features** — Dark/Light theme toggle (`localStorage`), article bookmarking & drawer (`localStorage`), reading progress indicator, back-to-top button, breadcrumbs, related reading, custom `404.html`, and dedicated `pages/sources.html`.

## Run Locally

```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.
