# Marc Itable portfolio (React + Vite)

## Run it
    npm install        # first time only
    npm run dev        # http://localhost:5173
    npm run build      # creates dist/ (the finished website)
    npm run preview    # test the built site locally

## Where things are
    src/data.js              ALL your content (text, links, numbers, skills, jobs). Edit this first.
    src/config.js            accent colors, default accessibility settings, status labels
    src/index.css            all styles, in 10 numbered sections
    src/App.jsx              theme + accessibility settings + page order
    src/components/          Header, Hero, Footer, forms, chat, pop-ups, PrivacyNotice (warning icon) ...
    src/hooks/               useReveal (scroll fade-in), useDialog (focus + Escape for pop-ups)
    src/components/sections/ one file per page section (Glance, Skills, Stack, Work, Process, Samples, Experience, Contact)
    src/utils/               icons, security helpers, motion helper
    public/images/           put profile.webp here
    public/_headers          security headers for Cloudflare (allows formspree.io)
    wrangler.jsonc           tells Cloudflare to publish the dist folder

## Common edits
- Change text, links, numbers, skills, jobs ........ src/data.js
- Availability dot (green / orange / red) .......... status in src/data.js
- Photo ............................................ put the file in public/images/ and set photo in src/data.js
- Footer text ...................................... src/components/Footer.jsx
- Data privacy notice wording ...................... src/components/PrivacyNotice.jsx
- Colors ........................................... variables at the top of src/index.css
- Formspree forms .................................. bugEndpoint and contactEndpoint in src/data.js

## Deploy
Push to GitHub, then Cloudflare: build command `npm run build`, deploy command `npx wrangler deploy`.

## Versioning (Semantic Versioning: MAJOR.MINOR.PATCH)
| Change | Bump | Example | Commit message starts with |
|---|---|---|---|
| Bug fix, wording, small style change | PATCH | 1.0.0 -> 1.0.1 | `fix:` or `docs:` or `style:` |
| New feature or section, backwards compatible | MINOR | 1.0.1 -> 1.1.0 | `feat:` |
| Big redesign or breaking change | MAJOR | 1.1.0 -> 2.0.0 | `feat!:` or `BREAKING CHANGE:` |

Release steps (after committing your changes):

    npm run release:patch      # or release:minor / release:major  (updates package.json, commits, creates the tag)
    git push --follow-tags

Then add a short entry to CHANGELOG.md and (optionally) publish a GitHub Release from the tag.
