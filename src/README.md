# src

Application source code. For guides, see the [documentation index](../docs/README.md). Each sub-folder has its own README.

## app/

Pages use the Next.js App Router: each folder is a URL.

| Route | File | Notes |
| --- | --- | --- |
| `/` | `app/page.tsx` | Home: founders hero, 3D sphere, technologies, research, contact |
| `/about`, `/technologies`, `/research`, `/founders` | `app/about`, … | Company pages |
| `/products`, `/products/[slug]` | `app/products` | Catalog, search, filters, product page |
| `/cart` | `app/cart/page.tsx` | Client component, uses the cart context |
| `/checkout` | `app/checkout` | Form plus `placeOrder` server action |
| `/order/[code]` | `app/order/[code]` | Confirmation (needs the matching phone) |
| `/track` | `app/track` | Order tracking by code and phone |
| `/projects`, `/news` | `app/projects`, `app/news` | Projects and news |
| `/configure` | `app/configure` | 3D configurator; prices products from the database |
| `/compare`, `/solutions`, `/academy` | `app/compare`, `app/solutions`, `app/academy` | Content from `lib/content.ts` |
| `/contact` | `app/contact` | Contact form plus `sendMessage` action |
| `/admin/login` | `app/admin/login` | Password login, rate limited |
| `/admin/*` | `app/admin/(panel)` | Protected panel; the layout checks the session |

Every admin server action calls `adminDb()`, which checks the session first, because server actions can be called directly.

## components/

Shared UI: header, footer, mobile menu, page shell, design-system pieces in `ui/`, home sections in `home/`, and the cart (`cart/`) for the shop pages. See [components/README.md](components/README.md).

Showcase and slider:

- `components/showcase/`: the 3D hero. `showcase-data.ts` (robot names, specs, colours), `robot-models.ts` (robots built from three.js shapes), `showcase-engine.ts` (scene, ring, lights, assembly animation), `robot-showcase.tsx` (the React section with arrows, swatches and progress)
- `components/configurator/`: the 3D configurator (model, colour, add-ons, live price, share link)
- `components/showcase/product-viewer.tsx`: the product page 3D viewer
- `components/newsletter/`, `whatsapp-button.tsx`, `reveal.tsx`: newsletter signup, floating WhatsApp button, scroll reveal
- `components/project-art.tsx`: line-art backdrops used when a project has no photo
- `i18n/`: `<T>` and the Bangla dictionary (`bn.ts`)
- `components/admin/`: admin sidebar and the dashboard charts

## lib/

- `data.ts`: read queries for products, projects and posts (falls back to sample data without a database)
- `orders.ts`: order lookup for customers and status labels
- `auth.ts`: admin session (signed JWT cookie), password check and login rate limit
- `admin.ts`: `adminDb()` guard and form helpers
- `validation.ts`: Zod schemas for checkout, contact and tracking
- `site.ts`, `technologies.ts`, `research.ts`, `founders.ts`, `sample-data.ts`, `format.ts`: content and helpers
