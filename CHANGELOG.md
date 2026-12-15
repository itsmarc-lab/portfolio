# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/) and the version numbers follow
[Semantic Versioning](https://semver.org/): MAJOR.MINOR.PATCH.

## [1.1.0] - 2026-12-16

### Added
- Website version (for example v1.1.0) shown at the bottom of the footer, always matching package.json.

### Changed
- "Report a bug" is now a button, placed below the data privacy notice in the footer.
- Libraries updated: React 18.3.1 to 19.3.1, Vite 5 to 8.4.3, @vitejs/plugin-react to 6.3.1 (needs Node 20.19+ or 22.12+).
- README rewritten in a standard format with version badges.



## [1.0.0] - 2026-12-15

First official release.

### Added
- Single-page React + Vite portfolio: hero, at a glance, toolbox, languages and tools, work highlights, how I test, samples, experience and education, contact.
- Availability status pill, light and dark mode, four accent colors and an accessibility panel (text size, high contrast, readable font, underlined links, reduce motion).
- Contact form and "Report a bug" form that send to Formspree, with required reply email on the contact form.
- "Other ways to send": Apple Mail, Gmail, Outlook, Yahoo and copy. Desktop opens the website, phones open the app and fall back to the website.
- "Ask my portfolio" chat with built-in answers and greetings.
- Data privacy notice (opens only when tapped) covering my data, visitor data and the Philippine laws RA 10173 and RA 10175.
- Promo pop-up (once per visit), back-to-top button, count-up numbers, loading skeleton.
- Cloudflare deployment config and security headers.
- Commented, modular source code.
- The website version (for example v1.0.0) is shown at the bottom of the footer and always matches package.json.

### Changed
- Dependencies updated to the latest versions at release time: React 19.3.1, React DOM 19.3.1, Vite 8.4.3 and @vitejs/plugin-react 6.3.1 (requires Node.js 20.19+ or 22.12+).

### Changed (design)
- "Report a bug" is now a button placed below the data privacy notice in the footer.

### Fixed
- Privacy notice opens centered on screen from both places, starts at the top (or at the visitor section from the contact form), and fits phones.
