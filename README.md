# ryan-ch.github.io

Personal portfolio site for **Ryan Hong Chin Choong** — Integrations Software Engineer with 10+ years of experience in system integrations, workflow automation, AI integrations, multi-company dashboards & CMS platforms, and Docker/Kubernetes operations.

Live site: **https://ryan-ch.github.io/**

## Structure

- `index.html` — Page layout, hero, integration topology diagram, capabilities, approach, background, contact section, and case study modal.
- `styles.css` — Responsive styling with dark/light theme support (persisted in `localStorage`).
- `script.js` — `PROJECTS` data array, category filters, modal dialog, theme toggle, copy-email helper, and scroll animations.
- `assets/` — Custom dark-slate editorial illustrations for each case study and the background section.
- `.nojekyll` — Disables Jekyll processing so GitHub Pages serves static files directly.

## Customizing Case Studies

Open `script.js` and edit the `PROJECTS` array. Each entry controls both the card grid and the detail modal:

- `category`: `'automation'`, `'ai'`, `'platforms'`, or `'infra'`
- `categoryLabel`: Text displayed above the title
- `title`, `summary`, `clientType`, `role`, `deployment`
- `challenge`: Problem statement
- `approach`: Bullet points describing architecture & execution
- `outcomes`: Bullet points highlighting impact
- `tags`: Technology and pattern badges

To update your contact email or links, edit the `#contact` section in `index.html`.

## Local Preview

Open `index.html` directly in a browser, or run a lightweight static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
