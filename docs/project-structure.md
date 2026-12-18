# Project structure

```
.
├── .github/                 CI workflow, issue and pull request templates
├── docs/                    This documentation (and docs/images screenshots)
├── legacy/                  First static HTML prototype, kept for reference
├── public/                  Files served as-is
│   ├── images/              Logo and Fikron Group banner
│   └── commercial.html      Animated 60-second commercial
├── src/
│   ├── app/                 Pages (Next.js App Router): one folder per URL
│   │   ├── admin/           Admin login and the protected panel
│   │   ├── configure/       3D configurator
│   │   ├── products/        Catalog and product pages
│   │   ├── checkout/        Checkout form and order server action
│   │   └── …                about, technologies, research, projects, founders,
│   │                        news, contact (+ earlier shop pages: products, cart, …)
│   ├── components/          Reusable UI
│   │   ├── admin/           Admin sidebar and dashboard charts
│   │   ├── background/      Animated site background
│   │   ├── card-slider/     Card-opening project slider
│   │   ├── cart/            Cart context and buttons
│   │   ├── configurator/    3D configurator UI
│   │   ├── newsletter/      Newsletter form and action
│   │   └── showcase/        three.js robots, engine, hero, exploded view
│   ├── db/                  Database schema, client and seed script
│   └── lib/                 Data access, auth, validation, content, settings
├── drizzle.config.ts        Database tool settings
├── next.config.ts           Next.js settings and security headers
└── package.json             Scripts and dependencies
```

## Which file do I edit?

| I want to… | Edit |
| --- | --- |
| Change the company name, phone, email or Facebook link | `src/lib/site.ts` (or `.env` for phone/email) |
| Change the menu | `src/lib/site.ts` (`navLinks`) |
| Change the 3D robots' names, specs, colours or add-on prices | `src/components/showcase/showcase-data.ts` |
| Change comparison rows, solutions or courses | `src/lib/content.ts` |
| Change the technologies | `src/lib/technologies.ts` |
| Change research areas or founders | `src/lib/research.ts`, `src/lib/founders.ts` |
| Add projects or news posts | The admin panel (`/admin`) |
| Change colours and shared styles | `src/app/globals.css` |
| Change the logo | Replace `public/images/logo.png` (same name) |

Each source folder also has its own `README.md`.
