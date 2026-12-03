# Manual tasks (not done in code)

- [x] Email resolved: `admin@electromech.com` is live (single constant in `lib/site-data.js`). Optional: confirm whether a separate sales mailbox exists and, if so, add it.
- [ ] **Create the form endpoint** (Formspree or Web3Forms), set `NEXT_PUBLIC_FORM_ENDPOINT` (and `NEXT_PUBLIC_FORM_ACCESS_KEY` for Web3Forms) in the host's build settings, rebuild, and send a test enquiry.
- [ ] **Client logos:** permission confirmed by the owner. Keep a copy of each permission, and confirm the wording allows "clients" before retitling the section from "Organisations featured in our company profile".
- [ ] **Google Business Profile:** create or claim the listing for the Kawale office (Shop A2, Guoji Shopping Complex, Area 49), verify it, and add the website, phone numbers, hours and real photos.
- [ ] **Supply verified proof:** years in operation, projects delivered, sectors served (`proofPoints`, `sectors`), and registrations/accreditations (`credentials`) in `lib/site-data.js`, each marked `verified: true` / `confirmed: true`.
- [ ] **Leadership:** a headshot and short bio for the Managing Director; optional founded year and company story (`leadership`, `aboutDetails`).
- [ ] **Photos:** stock photos from the `redesign/polish-and-launch-fixes` branch are in use (`public/images/site/`). Fill in source, photographer and licence for each in `public/images/CREDITS.md` and replace any photo whose licence you cannot confirm. Replace stock with real photos when available. The 78 raw originals stay on that branch; do not copy them into `public/` on main (they would be published with the site).
- [ ] **Logo:** supply an SVG or transparent PNG as `public/electromech-logo.svg`; the header switches to it automatically.
- [ ] **Review `/privacy/`** and confirm the form provider named there matches the one chosen.
- [ ] **Re-test after launch:** mobile, WhatsApp button, quote form, map, PDF link.
- [ ] **Public sector page (branch `public-sector-page`, off until confirmed):** ask the directors whether ElectroMech bids for government or parastatal work and holds an active MANEPS vendor registration. If so, fill in `publicSector` in `lib/site-data.js` (intro, `maneps.registered/vendorName/status` exactly as shown on MANEPS, categories, documents available on request) and set `show: true`. Do not claim registration or documents that are not confirmed.
