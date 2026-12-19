# src/app

Pages, layouts and server actions (Next.js App Router). Each folder is a URL.

| Folder | URL | What it is |
| --- | --- | --- |
| `page.tsx` | `/` | Home: hero with founders, who we are + 3D sphere, technologies, way of working, research, founders, projects & news, contact |
| `about/`, `technologies/`, `research/`, `founders/` | `/about`, … | Company pages (`/services` redirects to `/technologies`) |
| `products/` | `/products`, `/products/[slug]` | Catalog and product pages with 3D viewer |
| `configure/` | `/configure` | 3D configurator |
| `compare/` | `/compare` | Robots side by side |
| `solutions/`, `academy/` | `/solutions`, `/academy` | Industries and courses |
| `cart/`, `checkout/` | `/cart`, `/checkout` | Cart and order placement (`checkout/actions.ts`) |
| `order/[code]/`, `track/` | `/order/…`, `/track` | Order confirmation and tracking |
| `projects/`, `news/` | `/projects`, `/news` | Projects with filter and details; news (`/blog` redirects here) |
| `contact/` | `/contact` | Contact form (saved to Admin → Messages) and email draft |
| `admin/` | `/admin/*` | Login and protected admin panel |
| `layout.tsx` | all pages | Header, footer, glows, language + calm script, cart, structured data |
| `*/layout.tsx` in shop and admin folders | shop, admin | Wrap the earlier pages in the dark `Legacy` frame |
| `globals.css` | all pages | Tailwind setup, brand tokens, shared classes, animations |
| `sitemap.ts`, `robots.ts` | `/sitemap.xml`, `/robots.txt` | SEO files |

Rules:
- Files named `actions.ts` start with `"use server"` and validate their input.
- Admin pages and actions must call `adminDb()` or `requireAdmin()` first.
