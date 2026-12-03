# ElectroMech Solutions Limited website

A fast, static-export Next.js website for ElectroMech Solutions Limited. Content is intentionally centralised in `lib/site-data.js` so the service descriptions and insight cards are easy to revise before a CMS is connected.

## Start locally

1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run dev` and visit `http://localhost:3000`.
4. Run `npm run build` for the production static site. It creates an `out/` folder, which can be uploaded to any ordinary static host.

## Deploy

- **Static hosting:** upload everything inside `out/` to the web root after `npm run build`.
- **Netlify / Cloudflare Pages:** set build command to `npm run build`; publish directory is `out`.
- **Domain:** point `electromechmw.com` to the chosen host, then change the URL in `app/layout.jsx`, `app/sitemap.js` and `public/robots.txt` if the final canonical domain differs.
- **Form:** set `NEXT_PUBLIC_FORM_ENDPOINT` (see `.env.example`) to a Formspree or Web3Forms endpoint so quote requests arrive by email.
  1. Create a form at formspree.io (use its `https://formspree.io/f/...` URL) or web3forms.com (endpoint `https://api.web3forms.com/submit`, plus its access key in `NEXT_PUBLIC_FORM_ACCESS_KEY`).
  2. Set the variable(s) in your host's build settings and rebuild; they are baked in at build time.
  3. Submit a test enquiry from the live site and confirm it reaches the inbox.
  If no endpoint is set, the button reads "Continue on WhatsApp" and hands the enquiry to WhatsApp (+265 999 858 218). Run `npm test` to check the form logic.

## Editorial handover

- Edit services, proof points, credentials, sectors, leadership and image slots in `lib/site-data.js`. Proof points, credentials and sectors render only when an entry is marked `verified: true` / `confirmed: true`; supply only facts the company has confirmed.
- The service detail pages are generated automatically from those records.
- Replace the company-profile images with rights-cleared project photography when available. `showClientLogos` in `lib/site-data.js` hides the client-logo strip until each organisation approves it.
- Projects and Insights pages are hidden from navigation, the sitemap and search (noindex) until real case studies and articles exist.
- Use a CMS such as Sanity, Contentful or a headless WordPress only when the team needs browser-based authoring; the current structure is ready to map those records into page components.

## Required from the client before launch

1. Approved logo files and brand usage rules.
2. Rights-cleared project photos with descriptions and alt text.
3. Client-approved project case studies: sector, scope, role, location and outcomes.
4. Written testimonials and named client-logo permissions, if they are to be used.
5. Confirmed certifications, registrations and accreditations, if any.
6. Approved team bios, headshots and the correct public email address. Resolved: the owner confirmed `admin@electromech.com` is the live address (set in `lib/site-data.js`).
7. A form-delivery provider/account and a privacy policy if personal data will be collected.

8. A vector (SVG) or high-resolution transparent logo. The supplied JPG is small; the header uses a white badge to cope.
9. A review of `/privacy/`. (Email resolved: `admin@electromech.com`.)


## Logo-permissions checklist

Before setting `showClientLogos` to `true` in `lib/site-data.js`:

- [x] Written permission from each organisation whose logo appears: the owner confirmed on 2 Dec 2026 that permission was obtained.
- [ ] The permission says how the logo may be described (the section is currently titled "Organisations featured in our company profile"; change to "clients" only if the permissions say so) (for example "clients" versus "organisations we have worked with"). Retitle the section in `app/page.jsx` to match exactly.
- [ ] Logo files supplied by the organisation, or confirmed as acceptable to use.
- [ ] A copy of each permission saved by the company, and the date noted here.
- [ ] Remove any logo that has not been approved from `featuredOrganisations` in `app/page.jsx`.

## Homepage carousel

`components/Carousel.jsx` is a manual, swipeable carousel (CSS scroll-snap, no autoplay, no library). Edit `carouselSlides` in `lib/site-data.js` (image, alt text, title, caption) or set `showCarousel` to `false` to hide it. Slide images are 800x560 WebP under 100 KB in `public/images/site/`. They are stock photos: captions must name engineering topics only, never specific projects, clients or capabilities beyond the stated services.
