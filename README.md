
<div align="center">

<img src="assets/banner.png" alt="Ariff Lutfi, portfolio: the home page, the Collins Aerospace Malaysia work and the GitHub projects section of the site." width="100%" />

<br />

# Ariff Lutfi — Portfolio

**Personal portfolio site for Ariff Lutfi Bin Shahrim**, a final-year Bachelor of Information Technology (Hons.) student (Big Data) at Universiti Teknologi MARA (UiTM), looking for a data analytics role starting in 2027.

<br />

[![Live site](https://img.shields.io/badge/Open-yutfi.github.io-7c83ff?style=for-the-badge&logo=googlechrome&logoColor=white)](https://yutfi.github.io)
[![Projects](https://img.shields.io/badge/GitHub_projects-12-c6f45a?style=for-the-badge&logo=github&logoColor=0b0d1a)](https://yutfi.github.io/projects/)
[![No build](https://img.shields.io/badge/No_build_step-ff6b6b?style=for-the-badge)](#how-it-works)

![HTML5](https://img.shields.io/badge/HTML5-e34f26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222?style=flat-square&logo=github&logoColor=white)

[What's on the site](#whats-on-the-site) · [How it works](#how-it-works) · [Run locally](#run-locally) · [Editing](#editing-the-content) · [Structure](#repository-layout) · [Accessibility](#accessibility-and-responsiveness)

</div>

<br />

The site is one hand-written HTML file. There is no framework, no build step and no package install.

## What's on the site

| | |
| --- | --- |
| 🏠 **Hero** | Name, one-line pitch, current status, links to resume and transcript. |
| 📊 **Selected work** | Collins Aerospace Malaysia internship (eight tools, each with a status, a start date and a before and now line, plus a count-up summary), the HiveWatch final-year project, the Government Expenditure (INFRA) dashboard, and CareTrack (Bronze Medal, iRISE 2025). |
| 🧰 **Toolkit** | A filterable skills table, with a live `SELECT * FROM toolkit WHERE ...` line that updates as you pick a category. |
| 🤝 **Beyond coursework** | Committee and organising roles, with certificates and event videos. |
| 🎓 **Education and certifications** | UiTM, KMNS matriculation, and certificates (Simplilearn, Oracle Academy, UiTM workshop). |
| 💻 **GitHub projects** | A section on the home page shows all 12 projects as banner tiles, sorted into four categories (see below) with a category filter. A hub at `projects/` groups them by category, and each project has its own page (`projects/<name>.html`) with real screenshots, what it does, what it is built with, its status and links. |
| ✉️ **Contact** | Email (tap to copy), LinkedIn, GitHub, resume download. |

### GitHub projects by category

| Category | Projects |
| --- | --- |
| Money and commerce | Aturan, EquityLens, E-Bill Estimator, OneShotBid, ROH;SOTT |
| Malaysia: data, maps and safety | RakyatLens, Arah, DisasterZone |
| Media and entertainment | OpenSong, My Smart TV |
| Games | LifeVerse, Yutfi MiniGames |

ROH;SOTT is a website I built for a fashion label. The label, its photographs and its films belong to ROH;SOTT, and its project page says so.

Banners and screenshots are real screens from each project (`assets/projects/`). Descriptions follow each repository's own README, including what is unfinished or untested.

### Projects featured

- **Collins Aerospace Malaysia** — eight Power BI, Excel VBA and PowerPoint tools built during industrial training in Operations Automation & Analytics (Sep–Dec 2026): Spare Parts Analytics, Skill Matrix, Shipment Report Generator, Master Data Generator, Operations Cell Board Macros, A380 Kit Tracker, Short Shipment Tracker and the Valve & ACM shopfloor layout. Each shows its status and a before and now line. Status and dates follow the [YutfiWorkspace](https://yutfi.github.io/YutfiWorkspace/) project log. These are internal tools, so no screenshots or data are shown.
- **HiveWatch** — a Power BI dashboard on stingless-bee (Kelulut) colony health for the UiTM Dungun apiary, built from 22,000+ IoT sensor records plus rainfall and harvest data.
- **Government Expenditure Analytics (INFRA)** — a three-page Power BI dashboard on Development and Operating expenditure datasets.
- **CareTrack** — a hospital queuing system concept; I was the UI/UX designer on the team.

## How it works

```mermaid
flowchart LR
  A["index.html<br/>markup, styles, scripts"] --> B["Hero canvas<br/>points resolve into a trend line"]
  A --> C["IntersectionObserver<br/>reveals, scroll-spy, count-up"]
  A --> D["projects/*.html<br/>one page per GitHub project"]
  A -. "images and videos" .-> E["Google Drive<br/>thumbnails and previews"]
```

1. The whole portfolio is one HTML file with its CSS and JavaScript inline. Each section has an `id`: `#work`, `#skills`, `#experience`, `#education`, `#contact`.
2. The `projects/` hub and the pages under it share `projects/projects.css`.
3. GitHub Pages publishes the `main` branch root, so there is nothing to build.

## Tech

- Plain HTML, CSS and vanilla JavaScript in a single [`index.html`](./index.html)
- [Google Fonts](https://fonts.google.com/): Archivo, Archivo Expanded, Inter Tight, JetBrains Mono
- `<canvas>` for the hero animation (scattered points resolving into a trend line)
- `IntersectionObserver` for scroll reveals, the scroll-spy nav and count-up numbers
- Images, documents and event videos are hosted on Google Drive and embedded or linked from there

## Motion

Scroll reveals, staggered entrances, card tilt, button ripples, count-up numbers, a scroll progress bar, and a lightbox for project screenshots. The hero banner on each project page also tilts with the pointer. All of it is plain CSS and vanilla JavaScript.

## Accessibility and responsiveness

- Skip-to-content link, visible keyboard focus, and ARIA labels on the menu, filters and lightbox
- Respects `prefers-reduced-motion` (animations are switched off or shown in their final state)
- Mobile layout with a slide-down menu; hover effects are disabled on touch screens
- If a Drive image fails to load, the page shows an "image unavailable" caption instead of a broken image

## Run locally

Open [`index.html`](./index.html) in a browser. To serve it over HTTP instead:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

This is a GitHub user site (`<username>.github.io`), so GitHub Pages publishes the `main` branch root automatically. Pushing to `main` updates https://yutfi.github.io within a minute or two.

## Editing the content

Everything lives in [`index.html`](./index.html). Each section has an `id`: `#work`, `#skills`, `#experience`, `#education`, `#contact`.

- **Colours and type sizes:** CSS variables at the top of the `<style>` block (`:root`).
- **Headline:** the `.thesis` line in the hero. Alternative headlines are in an HTML comment just above it.
- **Skills:** add a row inside `#skillgrid`:
  ```html
  <div class="grid-row" data-cat="code"><span class="idx"></span><span class="nm">Skill name</span><span class="cat">Programming</span><span class="nt">Where I use it</span></div>
  ```
  `data-cat` must be one of `viz`, `model`, `db`, `auto`, `code`, `flow`, `design`, `tool`, `soft`. Numbering and row counts are generated by the script.
- **Photos:** `<img>` tags use the Drive thumbnail format `https://drive.google.com/thumbnail?id=FILE_ID&sz=w1400`. The file must be shared as "Anyone with the link".
- **Event videos:** add `data-video="DRIVE_FILE_ID"` and `data-cap="Caption"` to a `.doc-vid` button. The lightbox opens the Drive preview player.
- **Dates and status:** the "Now" chip, the internship readout and the contact paragraph carry dates. Update them when the status changes.

## Repository layout

```text
.
├── index.html        # the portfolio: markup, styles and scripts
├── projects/         # the GitHub projects hub and one page per project
│   ├── index.html
│   ├── projects.css
│   ├── projects.js   # reveals, tilt, filter, lightbox
│   └── <name>.html
├── assets/           # README banner (banner.png)
│   └── projects/     # project banners and screenshots (webp)
└── README.md
```

## Contact

Use the contact section on the live site: https://yutfi.github.io/#contact

<div align="center">

<br />

<sub>The banner shows real screens of the site: the home page, the Collins Aerospace Malaysia work and the GitHub projects section.</sub>

<br />

<sub>© 2026 Ariff Lutfi Bin Shahrim. All rights reserved. The text, photos and project material on the site are personal content and are not licensed for reuse.</sub>

</div>
