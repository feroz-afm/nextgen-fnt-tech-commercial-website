# Content editing

Some content is edited in the admin panel, some in code files. After editing a code file, commit and redeploy.

## In the admin panel (`/admin`)

| Content | Page |
| --- | --- |
| Products: name, price, stock, image link, visible, coming soon | Products |
| Order status | Orders board |
| Demo videos and project entries | Projects |
| Blog posts | Blog |
| Messages and newsletter list | Messages |

## In code

| Content | File |
| --- | --- |
| Company name, tagline, address, Facebook page | `src/lib/site.ts` |
| Email, phone, WhatsApp | `.env` (`NEXT_PUBLIC_CONTACT_*`, `NEXT_PUBLIC_WHATSAPP`) |
| Menu items | `src/lib/site.ts` → `navGroups` |
| Services (focus areas) | `src/lib/focus-areas.ts` |
| 3D robots: names, specs, colours, add-ons and prices | `src/components/showcase/showcase-data.ts` |
| Robot parts explained in the exploded view | `src/components/showcase/exploded-view.tsx` → `components` |
| Compare table rows | `src/lib/content.ts` → `compareDetails` |
| Solutions (industries) | `src/lib/content.ts` → `solutions` |
| Academy courses | `src/lib/content.ts` → `courses` |
| Product page FAQ | `src/app/products/[slug]/page.tsx` → `faqs` |
| Logo and banner | `public/images/logo.png`, `public/images/fikron-banner.png` |
| Commercial website address | `public/commercial.html` (search for `yourwebsite.com`) |

## Placeholders to replace before launch

- Sample products, prices and stock (admin → Products)
- Robot specs, add-on prices and course details (files above)
- Contact email, phone and WhatsApp (`.env`)
- Demo videos (admin → Projects; YouTube links play on the page)
- Product photos (admin → Products → image URL)

## Writing tips

- Keep product summaries to one sentence; put details in the description.
- Use real photos of your robots where you can; they build more trust than renders.
- Write prices in whole taka (8500, not 8,500).
