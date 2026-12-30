# ryan-ch.github.io

Personal portfolio site for **Ryan Hong Chin Choong** — Integrations Software Engineer with 10+ years of experience in system integrations, workflow automation, AI integrations, multi-company dashboards & CMS platforms, and Docker/Kubernetes operations.

Live site: **https://ryan-ch.github.io/**

## Structure

- `index.html` — Page layout, interactive architecture explorer, workflow simulator, capabilities, approach stepper, background, contact section, and case study modal.
- `styles.css` — Crisp white and emerald green design system with cursor spotlights, scroll progress, and responsive layout.
- `script.js` — Interactive architecture nodes, workflow simulation scenarios, `PROJECTS` data array, category filters, modal Prev/Next navigation, approach stepper, and prefilled email topic chips.
- `assets/` — Custom white-and-emerald vector illustrations (`.svg`) for the hero, workflow/platform sections, contact card, and every case study.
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
