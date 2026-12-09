# Architecture

The site is one Next.js application. Pages render on the server, interactive parts run in the browser, and data lives in PostgreSQL.

```mermaid
flowchart LR
  V[Visitor's browser] -->|pages| N[Next.js server]
  V -->|cart in localStorage| V
  N -->|server actions: checkout, contact, newsletter| DB[(PostgreSQL)]
  N -->|reads products, projects, posts| DB
  A[Admin browser] -->|signed cookie| N
  N -->|orders, stock, messages| DB
  V -.->|three.js 3D scenes| V
```

## Layers

| Layer | Technology | Where |
| --- | --- | --- |
| Pages and routing | Next.js App Router, React server components | `src/app` |
| Interactivity | React client components | files with `"use client"` |
| Styling | Tailwind CSS 4 + shared classes | `src/app/globals.css` |
| 3D | three.js (WebGL), loaded only in the browser | `src/components/showcase` |
| Forms and orders | Server actions with Zod validation | `src/app/**/actions.ts` |
| Database | PostgreSQL through Drizzle ORM | `src/db` |
| Admin auth | Signed JWT cookie (jose) | `src/lib/auth.ts` |

## Key decisions

- **Server-side truth.** The browser keeps the cart, but the server reloads every price, add-on and stock level when an order is placed.
- **No database? Still previewable.** Read helpers in `src/lib/data.ts` return sample content when `DATABASE_URL` is missing, so design work does not need a database.
- **3D loads lazily.** three.js is imported inside effects, so pages show text instantly and the 3D scene appears when ready. Scenes pause when off screen.
- **Content in code, records in the database.** Text that rarely changes (courses, solutions, robot specs) lives in TypeScript files; things that change daily (products, orders, posts) are in the database and edited in the admin panel.

## Request examples

- `GET /products/robotics-starter-kit`: server component loads the product, renders HTML; the 3D viewer starts in the browser.
- `POST` checkout (server action `placeOrder`): validates input, re-prices items, writes the order and items in one transaction, decreases stock, then redirects to `/order/[code]`.
- `GET /admin/orders`: layout checks the session cookie; the board is hydrated with the orders; drag-and-drop calls `updateOrderStatus`.
