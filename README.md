<div align="center">

# Marc Itable · QA Portfolio

[![Version](https://img.shields.io/github/package-json/v/itsmarc-lab/portfolio?label=version&color=c2410c)](CHANGELOG.md)
[![React](https://img.shields.io/github/package-json/dependency-version/itsmarc-lab/portfolio/react?label=React&logo=react&logoColor=white&color=087ea4)](https://react.dev)
[![Vite](https://img.shields.io/github/package-json/dependency-version/itsmarc-lab/portfolio/dev/vite?label=Vite&logo=vite&logoColor=white&color=646cff)](https://vite.dev)
[![Node](https://img.shields.io/badge/node-%E2%89%A5%2020.19-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)

A fast, accessible, single-page portfolio for a Quality Assurance tester, built with React and Vite.

</div>

## Features

- Responsive, single-page layout with light and dark mode
- Accessibility panel: text size, high contrast, readable font, underlined links, reduced motion
- Contact form and bug report form delivered to your inbox through Formspree
- Data privacy notice (opens on tap) and an "Ask my portfolio" chat
- Cloudflare-ready, with security headers

## Getting started

**Requirements:** Node.js 20.19 or newer (or 22.12+).

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run release:patch` / `release:minor` / `release:major` | Bump the version, commit and tag |

## Project structure

```
src/
  data.js         All site content (edit this first)
  config.js       Accent colors, defaults, status labels
  index.css       Styles, in numbered sections
  App.jsx         Theme, settings and page order
  components/     Header, Hero, Footer, forms, chat, dialogs
    sections/     One file per page section
  hooks/ utils/   Shared helpers
public/           Static files (put images/profile.webp here) and security headers
```

## Configuration

All content (text, links, skills, jobs, availability status, Formspree URLs) lives in [`src/data.js`](src/data.js). Colors are the variables at the top of [`src/index.css`](src/index.css).

## Deployment

Hosted on Cloudflare. Connect the repository and use:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Every push to `main` redeploys the site.

## Versioning

This project follows [Semantic Versioning](https://semver.org/). See [CHANGELOG.md](CHANGELOG.md) for the history.

| Change | Bump | Commit prefix |
|---|---|---|
| Bug fix, wording, small style change | Patch (1.0.0 → 1.0.1) | `fix:` `docs:` `style:` |
| New feature, backwards compatible | Minor (1.0.1 → 1.1.0) | `feat:` |
| Redesign or breaking change | Major (1.1.0 → 2.0.0) | `feat!:` |

```bash
git add . && git commit -m "feat: describe the change"
npm run release:minor        # or release:patch / release:major
git push --follow-tags
```

## License

© 2026 Marc Itable. All rights reserved.
