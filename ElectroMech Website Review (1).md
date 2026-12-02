# ElectroMech Website Review

*Review of the JosephMponda/ElectroMech repository · 29 November 2026*

This review is based on reading the whole repo: pages, components, data file, config and CSS. The site was not built or rendered, so the visual points come from the code, not from looking at the live pages.

## Does it resonate with the Siemens / ABB / Arup approach?

**Structurally, yes.** The foundations are better than most small-company sites:

- The hero is clear, with a "Request a quote" button in the header, hero and closing band.
- There is one page per service, with scope and deliverables.
- The contact flow is solid: a WhatsApp fallback, a honeypot against spam, a click-to-load map, and a service pre-fill from `?service=`.
- It is built for low bandwidth, with WebP images, no autoplay and a static export. Accessibility is considered too (skip link, focus styles, reduced motion).
- The rules against invented clients, metrics and testimonials are the right ones for credibility.

**What is missing is evidence, not layout.** Siemens-level sites feel premium because of the proof behind the layout, and that is where this site is thin.

## What to fix, add, remove or replace

### 1. Client logos (fix before launch)

- `showClientLogos = true` shows five logos under "Organisations in our company profile", but the README says to hide them until each organisation approves.
- Visitors will read that strip as "our clients", so the wording is ambiguous.
- Get written permission and retitle it (for example "Clients we've worked with"), or set the flag to `false`.

### 2. Real photography (replace)

- The hero and service images come from the company profile and, as the project notes say, are not ElectroMech projects.
- A hydro dam on Project Management and a transmission tower in the hero imply capability that has not been shown. Replace them with real site, workshop or team photos as soon as they are available.

### 3. Proof (add)

- The hero credibility strip ("Mechanical and electrical engineering", "Practical, project-focused solutions", "Based in Lilongwe") is just claims.
- Big firms put numbers there. Ask the company for verified figures such as years in operation, projects delivered and sectors served, and use only those.
- Also add credentials: Malawi Engineering Institution registrations, accreditations, and the standards the team works to.
- One or two real case studies would help more than any other change. Until then, hiding Projects is the right call.

### 4. About page (add)

- Leadership is a text card with a name and no photo or bio.
- The Vision, Mission and What-we-do cards have blank lines where icons or numbers seem to have been removed, so check how they render.
- Add a headshot, a short bio, the company story and the year founded.

### 5. Email discrepancy (fix before launch)

- The legacy site shows `admin@electromech.com` and the build uses `admin@electromechmw.com`.
- Confirm which one works. A wrong address silently loses leads.

### 6. Contact form (fix)

- With no `NEXT_PUBLIC_FORM_ENDPOINT` set, the email field is collected but never emailed, and the button says "Send on WhatsApp". Set up Web3Forms or Formspree so enquiries land in an inbox.
- The error message should also include a WhatsApp link, not only a phone number and email.

### 7. Logo (replace)

- The 249×169 JPG sits on a white badge in the header, which looks patched next to a premium navy design.
- Get an SVG or transparent PNG from the company.

### 8. Industries served (add, if true)

- ABB and Siemens organise by sector. If ElectroMech serves banking, hospitality, media or fuel, a short "Sectors" section would help.
- The logos suggest some of this, but only add what the company confirms.

### 9. Housekeeping (remove)

- `water.ino` is an unrelated Arduino sketch in the repo root. Delete it or move it elsewhere.
- The `insights` array in `site-data.js` is not used by any page, so delete it until the Insights page goes live.
- The company profile PDF is 5.3 MB. Label the link "PDF, 5 MB" so visitors on mobile data know before tapping.

### 10. SEO (add)

- Add `FAQPage` schema for the existing FAQ block.
- Create a Google Business Profile for the Kawale office, because that is how many Malawian clients will find the company.

## Priority

| Order | Items | Why |
| --- | --- | --- |
| First, before launch | 1, 5, 6 | Trust and lead-loss risks |
| Next | 3, 2, 4 | Moves the site from "clean and professional" to "premium" |
| Then | 7, 8, 9, 10 | Polish |

## Replacement imagery for the site

This section lists where to find stronger images for the hero, service cards, About page and page headers. I found these links by searching, and I only saw each photo's title and description, not the image itself. **Preview every photo before you download it.**

### Read this first: stock photos are a stopgap

The project notes say stock photography must not be presented as ElectroMech's work, and the earlier Unsplash image was removed for that reason. These photos are still fine for atmosphere (page headers, backgrounds, service cards), as long as you follow three rules:

- Never put them on project or case-study pages, and never label them as "our team" or "our work".
- Write alt text that describes the picture ("Transmission tower against a blue sky"), without claiming it is ElectroMech's.
- Replace them with real photos as soon as the company has some (see the shot list below). A real, slightly imperfect photo of Malawian technicians beats a perfect stock image.

### Licensing warnings

- **Only use Unsplash photos marked "Download" or "Download free".** Photos tagged **"For Unsplash+"** (many are from Getty Images) are paid and locked.
- Unsplash photos are free for commercial use and do not require attribution, but check the licence line on each photo page before downloading.
- Sites such as Magnific/Freepik list "free" photos that usually require attribution, and Adobe Stock and Getty Images are paid. Avoid them unless the company is happy to buy a licence or credit the author.
- Keep a short note of each photo's source link and photographer in your repo (for example in a `public/images/CREDITS.md`) in case a question is ever raised.

### Where each image should go

| Slot on the site | What to look for | Specific free photos found | More options to browse |
| --- | --- | --- | --- |
| **Homepage hero** (`power-line-hero.webp`) | A dramatic transmission tower or power line against sky, with room for the headline on the left | [Low-angle photo of a transmission tower (J. Kwoczała)](https://unsplash.com/photos/low-angle-photography-of-transmission-tower-WKRQ0eE3LpI) · [Green and grey transmission tower at night (Lafayette Public Power Authority)](https://unsplash.com/photos/green-and-grey-transmission-tower-during-nighttime-AA5v6sMcalY) | [Power transmission](https://unsplash.com/s/photos/power-transmission) · [Electrical substation](https://unsplash.com/s/photos/electrical-substation) · [Power grid](https://unsplash.com/s/photos/power-grid) |
| **Design & Development** card and page | Control panels, switchgear, engineering detail | [Control panel with electrical components](https://unsplash.com/photos/control-panel-with-electrical-components-is-shown-mSkj6UKt33Y) | [Electrical panel](https://unsplash.com/s/photos/electrical-panel) · [Switchboard](https://unsplash.com/s/photos/switchboard) |
| **Project Management** card and page | Hard hats, site work, people reviewing plans | None confirmed free. Many of the best ones are Unsplash+ | [Construction worker portrait](https://unsplash.com/s/photos/construction-worker-portrait) (filter to free photos) |
| **Asset Management** card and page | Industrial equipment, machinery, substations | [Close-up of old industrial gears and machinery](https://unsplash.com/photos/close-up-of-old-industrial-gears-and-machinery-3haIGP0Z2ME) · [Man working on a lathe in a workshop](https://unsplash.com/photos/man-working-on-a-lathe-in-a-workshop-59jotixIvNk) | [Industrial equipment](https://unsplash.com/s/photos/industrial-equipment) · [Industrial machinery](https://unsplash.com/s/photos/industrial-machinery) |
| **Advisory** card and page | Control room, instruments, inspection | [Man standing in a cluttered industrial workshop](https://unsplash.com/photos/man-standing-in-a-cluttered-industrial-workshop-OX3fv8D6QAk) | [Switchboard / control room](https://unsplash.com/s/photos/switchboard) |
| **About page** (`electrical-technician.webp`) | Workshop or technician imagery; swap for a real team photo once available | [Close-up of an old metal lathe in a workshop](https://unsplash.com/photos/close-up-of-an-old-metal-lathe-in-a-workshop-_VBsh_IKsD8) | [Mechanical engineering](https://unsplash.com/s/photos/mechanical-engineering) · [Mechanical complexity](https://unsplash.com/s/photos/mechanical-complexity) |
| **Page headers** (Services, About, Contact) | Wide, dark or low-detail images that work behind a navy overlay | Reuse a crop of the hero or one of the tower photos above | [Transmission lines](https://unsplash.com/s/photos/transmission-lines) · [Energy infrastructure](https://unsplash.com/s/photos/energy-infrastructure) |

### Technical specifications

The site is a static export with unoptimised images, so prepare each file before adding it to the repo.

| Use | Size | Format and weight |
| --- | --- | --- |
| Hero | 1600 × 1120 (matches the current file) or 1920 × 1080 | WebP, ideally under 250 KB |
| Service cards and detail pages | 800 × 560 | WebP, under 100 KB each |
| About page portrait | 800 × 1100 | WebP, under 120 KB |
| Page header banners | 1920 × 600 | WebP, under 150 KB |
| Social share image (`og-image.png`) | 1200 × 630 | PNG or JPG, under 300 KB |

- Save the files in `public/images/` using descriptive names (for example `hero-transmission-tower.webp`).
- Download the medium or large size from Unsplash, not the original, then crop and compress with a tool such as Squoosh (squoosh.app).
- For page headers, add a dark navy overlay in the CSS (about 60–70% opacity) so white text stays readable.
- Update the `image` and `imageAlt` fields in `lib/site-data.js`, and the hero `src` and `alt` in `app/page.jsx`.

### Shot list: real photos the company can take on a phone

A day with a phone and a few permissions would give the site a more authentic look than any stock photo. Ask the team to capture:

1. The team in branded workwear or hard hats, standing outside the Kawale office or at a site.
2. A technician working at a control panel or switchboard (with the client's permission and safety gear visible).
3. Site inspections: someone with a tablet or clipboard beside equipment.
4. Engineers reviewing drawings on a desk or on site.
5. Generators, transformers or other equipment the company has serviced or assessed.
6. The Managing Director, as a clean portrait for the About page.
7. The office exterior and the Guoji Shopping Complex signage, so visitors can recognise it.

Shoot in landscape, in daylight, with the phone held steady and the lens wiped clean. Get written permission from clients and anyone identifiable before any photo is published.
