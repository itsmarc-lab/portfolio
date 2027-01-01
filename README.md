<div align="center">

# Marc Itable · QA Portfolio

[![Version](https://img.shields.io/badge/version-2.1.0-3346c9?style=flat-square)](https://github.com/itsmarc-lab/portfolio/releases)
[![Node.js](https://img.shields.io/badge/node-%5E20.19.0%20%7C%7C%20%3E%3D22.12.0-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-JavaScript-000000?style=flat-square&logo=shadcnui&logoColor=white)](https://ui.shadcn.com/)
[![Motion](https://img.shields.io/badge/Motion-15-000000?style=flat-square)](https://motion.dev/)

A responsive QA portfolio showcasing mobile and web testing experience, work samples, and contact options.

</div>

## Features

- **Portfolio:** skills, languages and tools, work highlights, testing process, experience, and education.
- **Sample artifacts:** an illustrative bug report, enhancement suggestion, delivery-status animations, and interactive sample test run. These use sample data, not a real product.
- **Design:** shadcn/ui Lyra style, neutral surfaces, Amber accent by default, Inter, mixed Lucide and Material Design icons, and square-cornered components.
- **Motion:** staggered hero, At a Glance, Toolbox, Languages & Tools, and Work Highlights reveals, with animated counts, panel rows, and a current-role indicator. Reduced motion follows both device and accessibility settings.
- **Responsive interactions:** aligned card content, larger action buttons, and subtle hover feedback on supported devices. Work Highlights sibling dimming is disabled in high-contrast mode.
- **Accessibility:** light and dark modes; six accent colors; text size, contrast, readable font, link underline, and reduced-motion settings. Accessibility preferences are saved in the browser; color mode starts from the system preference.
- **Contact and reporting:** separate W3Forms contact and bug report forms, validation, animated success confirmations, a mail icon on the send button, and a copy-email button with mobile fallback. Mobile bug-report fields use a minimum 16px font to avoid automatic focus zoom.
- **Ask my portfolio:** suggested questions and built-in answers based on portfolio content, with an optional chat endpoint.
- **Other details:** data privacy notice, availability-aware end-of-page message, responsive navigation, and Cloudflare security headers.

## Getting started

**Requirements:** Node.js 20.19+ on the 20.x release line, or Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the local address shown in the terminal. Vite alone does not run the form Worker; to test form submissions locally, follow the configuration below.

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run sync:readme` | Synchronize package and Node.js version badges |
| `npm run release:patch` / `release:minor` / `release:major` | Bump the version (also updates the README badges), commit and tag |

## Project structure

```
src/
  data.js         Portfolio content and chat configuration
  config.js       Accent colors, defaults, status labels
  index.css       Styles, in numbered sections
  App.jsx         Theme, settings and page order
  components/     Header, Hero, Footer, forms, chat, dialogs
    sections/     One file per page section
    ui/           shadcn/ui components
  hooks/ utils/   Shared hooks and helpers
public/           Static files (put images/profile.webp here) and security headers
worker/           Cloudflare Worker for server-side form submission
functions/api/    Optional Cloudflare Pages chat function and its separate facts
tests/            Node.js tests
```

## Configuration

Site content (text, links, skills, jobs, availability, and end-of-page messages) lives in [`src/data.js`](src/data.js). Accessibility defaults and accent choices live in [`src/config.js`](src/config.js); theme styles are in [`src/index.css`](src/index.css). The shadcn/ui configuration is in [`components.json`](components.json).

Set `current: true` on a work-highlight project in [`src/data.js`](src/data.js) to display its current-role label and indicator.

### Contact and bug report forms

Create separate contact and bug report forms in [W3Forms](https://w3forms.com/). Add each form's access key as an encrypted **Worker secret** in Cloudflare, named `W3FORMS_CONTACT_KEY` and `W3FORMS_BUG_KEY`, respectively. Do not put keys in `VITE_` variables, source files, Git, or chat messages. The Worker requires both secrets at deployment and sends each form to W3Forms server-side. If a form cannot be sent, visitors are offered the direct email address.

For local form testing, copy [`.dev.vars.example`](.dev.vars.example) to `.dev.vars`, fill in the two keys privately, run `npm run build`, then run `npx wrangler dev` and open its local address. Current Wrangler requires Node.js 22.19 or newer, even though Vite supports older versions. The ignored `.dev.vars` file must never be committed. Regular `npm run dev` and `npm run preview` do not run the Worker.

In each W3Forms form's settings, add each production domain to Allowed Domains and set Reply-to to `{{email}}` if you want to reply to a visitor's email. The bug report email field is optional. Localhost is allowed by default. The Worker sends the validated site origin to W3Forms; confirm with a real submission that the provider accepts the Worker request and delivers its notification.

Previous `VITE_W3FORMS_CONTACT_KEY` and `VITE_W3FORMS_BUG_KEY` values were public in built assets. Replace those keys using W3Forms' current key-management process and remove the old build variables. Coordinate rotation with deployment so the existing site keeps working until the new forms are ready. Never paste key values into an issue, commit, terminal command, or chat.

The first three notification fields are numbered for alphabetical sorting. The `email` field remains unnumbered for W3Forms reply-to; the subject and bug report page are also unnumbered. W3Forms controls the final email layout.

### Chat

The chat uses built-in keyword-based answers by default and does not need an API key. Edit [`src/components/chatAnswers.js`](src/components/chatAnswers.js) for answer wording.

An optional endpoint can be configured with `chatEndpoint` in [`src/data.js`](src/data.js). The example [`functions/api/chat.js`](functions/api/chat.js) is a Cloudflare Pages Function and needs a server-side `GEMINI_API_KEY`. Its separate facts in [`functions/api/resume.js`](functions/api/resume.js) must be updated manually. Deploying the static assets with Wrangler alone does not deploy Pages Functions; a separately configured backend is required. Cross-origin endpoints also require an update to the `connect-src` policy in [`public/_headers`](public/_headers). The chat falls back to its built-in answers if the endpoint fails.

## Deployment

The included [`wrangler.jsonc`](wrangler.jsonc) publishes the built static assets and form Worker to Cloudflare. Its `name` must match the Worker name in the Cloudflare dashboard. Configure the two W3Forms Worker secrets before deploying; the deploy will fail if they are missing. Verify that the rate-limit `namespace_id` is unique within your Cloudflare account. The rate limit is approximate, per Cloudflare location, and shared IPs can be limited together; W3Forms may also apply its own upstream IP limit.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Automatic deployments depend on the Cloudflare project's Git configuration.
After deploying, test both forms and verify receipt in W3Forms and email. Provider compatibility and delivery cannot be guaranteed by local mocked tests.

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
