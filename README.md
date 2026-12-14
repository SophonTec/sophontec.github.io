# SophonTex — Landing Page

Single-page site for **SophonTex**, built around a mouse-scrubbed 3D hero of A.R.I.A with a typewriter intro and quick actions (pitch, work, operations, email).

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Hero: `public/assets/hero_scrub.mp4` / `.webm`, scrubbed by pointer movement

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build and local preview:

```bash
npm run build    # outputs to dist/
npm run serve    # preview build on http://localhost:4173
```

Other scripts: `npm run lint` (TypeScript check), `npm run clean`.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

- Live site: https://sophontec.github.io/
- Repository: https://github.com/SophonTec/sophontec.github.io

## Links used on the page

| Element | Destination |
| --- | --- |
| Labs | https://sophontex.com/ |
| Linkedin | https://www.linkedin.com/in/sheng-qiang-915971176/ |
| Github | https://github.com/SophonTec |
| Amaranton | https://amaranton.com/ |
| Pitch us an idea | `mailto:info@sophontex.com` |
| Come work here | https://github.com/SophonTec |
| See how we operate | https://sophontex.com/#home-section-1 |

## Notes

- Brand assets live in `src/assets/sophontex-logo.png` (header) and `public/sophontex-icon.png` (favicon / apple-touch-icon).
- The Helvetica Now webfont is loaded from `db.onlinewebfonts.com`; the page falls back to Helvetica Neue / Arial when it is unavailable.
- No API keys or backend are required — the site is fully static.
