# src/app

Pages, layouts and server actions (Next.js App Router). Each folder is a URL.

| Folder | URL | What it is |
| --- | --- | --- |
| `page.tsx` | `/` | Home: 3D hero, exploded view, products, solutions, slider, academy |
| `about/`, `services/` | `/about`, `/services` | Company pages |
| `products/` | `/products`, `/products/[slug]` | Catalog and product pages with 3D viewer |
| `configure/` | `/configure` | 3D configurator |
| `compare/` | `/compare` | Robots side by side |
| `solutions/`, `academy/` | `/solutions`, `/academy` | Industries and courses |
| `cart/`, `checkout/` | `/cart`, `/checkout` | Cart and order placement (`checkout/actions.ts`) |
| `order/[code]/`, `track/` | `/order/…`, `/track` | Order confirmation and tracking |
| `projects/`, `blog/` | `/projects`, `/blog` | Gallery and blog |
| `contact/` | `/contact` | Contact, quote, demo, course and lab requests |
| `admin/` | `/admin/*` | Login and protected admin panel |
| `layout.tsx` | all pages | Header, footer, background, cart, structured data |
| `globals.css` | all pages | Tailwind setup, brand tokens, shared classes, animations |
| `sitemap.ts`, `robots.ts` | `/sitemap.xml`, `/robots.txt` | SEO files |

Rules:
- Files named `actions.ts` start with `"use server"` and validate their input.
- Admin pages and actions must call `adminDb()` or `requireAdmin()` first.
