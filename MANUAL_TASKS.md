# Manual tasks (not done in code)

- [ ] **Confirm which email addresses are live** (`admin@electromechmw.com`, `sales@electromechmw.com`, legacy `admin@electromech.com`), then edit `adminEmail` / `salesEmail` in `lib/site-data.js` and update the README/AGENTS.md notes.
- [ ] **Create the form endpoint** (Formspree or Web3Forms), set `NEXT_PUBLIC_FORM_ENDPOINT` (and `NEXT_PUBLIC_FORM_ACCESS_KEY` for Web3Forms) in the host's build settings, rebuild, and send a test enquiry.
- [ ] **Client logos:** get written permission from each organisation, then follow the checklist in README.md before setting `showClientLogos` to `true`.
- [ ] **Google Business Profile:** create or claim the listing for the Kawale office (Shop A2, Guoji Shopping Complex, Area 49), verify it, and add the website, phone numbers, hours and real photos.
- [ ] **Supply verified proof:** years in operation, projects delivered, sectors served (`proofPoints`, `sectors`), and registrations/accreditations (`credentials`) in `lib/site-data.js`, each marked `verified: true` / `confirmed: true`.
- [ ] **Leadership:** a headshot and short bio for the Managing Director; optional founded year and company story (`leadership`, `aboutDetails`).
- [ ] **Photos:** take real photos (see the shot list in the review doc). For stock, use only Unsplash photos marked "Download", convert to WebP at the sizes in REVIEW.md, record sources in `public/images/CREDITS.md`, then wire them in `siteImages`. Delete raw originals from `public/images/incoming/` before deploying; that folder is published with the site.
- [ ] **Logo:** supply an SVG or transparent PNG as `public/electromech-logo.svg`; the header switches to it automatically.
- [ ] **Review `/privacy/`** and confirm the form provider named there matches the one chosen.
- [ ] **Re-test after launch:** mobile, WhatsApp button, quote form, map, PDF link.
