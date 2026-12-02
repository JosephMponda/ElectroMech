# ElectroMech Website Review

Review of this repository against engineering/industrial company sites (Siemens, ABB, Arup and similar). Structurally the site is solid; the gap is **evidence**, not layout.

## Findings
1. **Client logos (fix before launch).** `showClientLogos` showed five logos under "Organisations in our company profile" without written permission; visitors read it as "our clients". Get permission and retitle, or hide.
2. **Real photography (replace).** Hero/service images come from the company profile and are not ElectroMech projects. Use stock only for atmosphere (headers, backgrounds); never on project pages; alt text must describe the picture without claiming it is ElectroMech's. Replace with real photos.
3. **Proof (add).** Replace generic claims with verified figures (years, projects, sectors) and credentials (registrations, accreditations). Only verified facts.
4. **About page (add).** Leadership needs photo and bio; fix empty value-card elements; optional founded year and story.
5. **Email discrepancy (fix before launch).** Legacy site `admin@electromech.com` vs build `admin@electromechmw.com`. One constant, used everywhere.
6. **Contact form (fix).** Wire to a Web3Forms/Formspree endpoint; honest fallback label; error state with WhatsApp link, phone and email.
7. **Logo (replace).** Raster JPG on a white badge; use an SVG/transparent PNG when supplied.
8. **Industries served (add, if true).** Sectors section, only confirmed entries.
9. **Housekeeping (remove).** `water.ino`, unused `insights` array; label the 5 MB PDF with its size.
10. **SEO (add).** FAQPage JSON-LD from the FAQ data; Google Business Profile for the Kawale office.

## Imagery (stock is a stopgap)
| Use | Size | Format / weight |
|---|---|---|
| Hero | 1600x1120 or 1920x1080 | WebP, under 250 KB |
| Service cards and pages | 800x560 | WebP, under 100 KB |
| About portrait | 800x1100 | WebP, under 120 KB |
| Page header banners | 1920x600 | WebP, under 150 KB |
| Social share image | 1200x630 | PNG/JPG, under 300 KB |

Only use Unsplash photos marked "Download" (not "For Unsplash+"). Record each source in `public/images/CREDITS.md`.

## Priority
Before launch: 1, 5, 6. Next: 3, 2, 4. Then: 7, 8, 9, 10.
