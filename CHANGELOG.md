# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/) and the version numbers follow
[Semantic Versioning](https://semver.org/): MAJOR.MINOR.PATCH.

## [2.1.0] - 2027-01-01

### Added
- Motion for React reveals for the hero, At a Glance, Toolbox, Languages & Tools, and Work Highlights, respecting reduced-motion settings.
- Card, tag, and row hover feedback, a Work Highlights spotlight, and a pulsing current-role indicator.
- Mail icon on the contact form's send button.

### Changed
- Aligned content across At a Glance and Work Highlights card rows.
- Removed section-title icon backgrounds, enlarged the icons, and aligned the contact icon with the first line on mobile.
- Increased selected action, contact, and availability-dialog button sizes for desktop and mobile layouts.
- Simplified availability-dialog copy and removed the repeated detail lists.
- Marked ongoing work highlights with a `current` data field; disabled sibling dimming in high-contrast mode.

### Fixed
- Increased bug-report field font size to avoid automatic mobile focus zoom.
- Removed rounded corners from the bug-report dialog on mobile.

## [2.0.1] - 2026-12-22

### Fixed
- Match the Wrangler Worker name to the Cloudflare project to fix deployment configuration.

## [2.0.0] - 2026-12-22

### Added
- shadcn Lyra-based components, Inter typography, Lucide icons, and an Amber default theme with additional accessibility accent choices.
- Animated success checks for contact and bug report submissions, respecting reduced-motion settings.
- Sequential number animation in the How I test section, with reduced-motion support.
- Copy icon on the email button.

### Changed
- Updated cards, buttons, footer, dialogs, and section labels to match the square-cornered theme.
- **Form configuration migration:** replaced Formspree with separate W3Forms contact and bug report forms, sent through a Cloudflare Worker. Configure `W3FORMS_CONTACT_KEY` and `W3FORMS_BUG_KEY` as Worker secrets and set up W3Forms reply-to; see the README.
- Ordered the first three notification fields and retained the unnumbered email field for W3Forms reply-to.
- Refined contact and bug report form wording, layout, validation, and confirmation states.
- Removed the mobile-app language note from Languages & tools.
- Share submission date formatting between forms and calculate it only when sending.
- Updated the portfolio chat's answers, suggested questions, and styling to reflect the current site.
- Hid the header work-status pill on phones while keeping the full status in the bottom dialog.
- Standardized buttons to medium on desktop and small on phones, retaining the original hero button and skill-level badge sizes.
- Refreshed the README and package-version badges for the current portfolio.

### Fixed
- Keep the bug report dialog open and show a friendly error when submission fails.
- Keep the accessibility panel and header controls usable on narrow screens at larger text sizes.
- Restore copy-email feedback on mobile browsers and show an error when copying is blocked.
- Keep W3Forms keys out of browser assets and restrict form submissions with server-side validation and rate limiting.

## [1.2.1] - 2026-12-17

### Changed
- Work status set to "Not available".

## [1.2.0] - 2026-12-16

### Added
- React listed as a Familiar language (used for personal projects).
- Sample artifact: short suggestion/enhancement (description, suggestion, acceptance criteria, impact).
- Status strip (colored pill and loading bar) at the bottom of the bug and enhancement samples; it moves by itself through Scoping, Move to Dev, Dev In Progress, Waiting for QA, QA In Progress, Ready for Deployment, Approved for Deployment and Deployed, one color per status, with a delay between steps.
- Test run animation: queued, running (spinner and highlighted row), pop-in PASS/FAIL, progress bar and a summary.
- Experience timeline: the vertical line draws itself from the oldest job up to the current one, lighting each dot.
- End-of-page pop-up now shows the current work status at the top-left and uses different text for Available, Part-time and Not available.

### Changed
- Sample artifacts are shown one per line on every screen size.
- Footer "Report a bug" button and privacy chip are smaller and more compact.
- Sample bug report is now Critical, on Staging · iOS, with OS version and app build number.
- Contact heading reworded ("Let's hunt down bugs before your users find them.").
- Chat availability answer follows the current work status.


## [1.1.0] - 2026-12-15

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
