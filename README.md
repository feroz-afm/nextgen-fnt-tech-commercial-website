<div align="center">

<img src="public/images/logo.png" alt="NextGen FNT Tech logo" width="96">

# NextGen FNT Tech – Company Website

**Ideas Into Innovation.** · A Fikron Group company

Robotics, AI and software company website with a 3D robot showcase, 3D configurator, online ordering and an admin panel.

[Facebook](https://www.facebook.com/profile.php?id=61597350741435) · [Documentation](docs/README.md) · [Getting started](docs/getting-started.md) · [Admin guide](docs/admin-guide.md)

</div>

![NextGen FNT Tech home page with a 3D robot built piece by piece](docs/images/home-hero.jpg)

## Features

**Public site**
- 3D "built piece by piece" hero: a robot assembles part by part on a glowing ring (three.js). Switch robots with the arrows, change the colour, drag to rotate
- **3D configurator** (`/configure`): pick a robot, colour and add-ons (arm, camera, battery, LiDAR, case, training). Add-ons appear on the 3D model, the price updates live, and the configuration can be shared as a link. Orders go to the cart and the server re-prices them
- **Scroll exploded view** on the home page: the robot opens into stacked layers while each part is explained
- 3D viewer on robot product pages, with specs, in-the-box and FAQ sections
- Compare robots (`/compare`), Solutions by industry with demo requests (`/solutions`), Academy courses and school lab setup (`/academy`)
- Dropdown menus, newsletter signup, floating WhatsApp button (set `NEXT_PUBLIC_WHATSAPP`), scroll reveal animations
- Animated card slider for projects: the next card grows into the full background
- Home, About and Services pages, with the animated 60-second commercial
- Product catalog with search and category filters, and a page for each product
- Cart saved in the browser, and checkout with cash on delivery
- Order confirmation and order tracking (order code + phone number)
- Projects gallery (YouTube links are embedded automatically)
- Blog
- Contact and quote form, with spam protection
- SEO: page metadata, `sitemap.xml` and `robots.txt`

**Admin panel** (`/admin`, password protected)
- Login card with an animated neon border
- Glass dashboard: sales today, last 14 days, revenue and orders chart, delivery donut, orders per day, stock watch
- Orders board: drag cards between New → To pack → Packed → Shipped → Delivered (customers see the status on the tracking page)
- Products: add, edit price and stock, hide, mark as coming soon, delete
- Messages inbox (questions, quotes, demo requests, course enrolments, lab requests) and newsletter subscriber list
- Projects and blog management

## Getting started

Requirements: Node.js 22+ and a PostgreSQL database.

```bash
npm install
cp .env.example .env      # then fill in DATABASE_URL, ADMIN_PASSWORD and AUTH_SECRET
npm run db:push           # create the tables
npm run db:seed           # add sample products, projects and a blog post
npm run dev               # http://localhost:3000
```

Without `DATABASE_URL`, the public pages still work and show the sample content, but checkout, contact and the admin panel need the database.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run typecheck` | Check TypeScript types |
| `npm run db:push` | Create or update database tables from the schema |
| `npm run db:generate` | Generate SQL migration files |
| `npm run db:seed` | Insert sample content |

## Project structure

```
.
├── .github/workflows/   CI: typecheck and build on every push
├── docs/                Deployment and admin guides
├── legacy/              Original static HTML prototype (kept for reference)
├── public/              Images and the animated commercial (commercial.html)
└── src/
    ├── app/             Pages and server actions (App Router)
    │   └── admin/       Admin login and panel
    ├── components/      Header, footer, cart and shared UI
    ├── db/              Database schema, client and seed script
    └── lib/             Data access, auth, validation and helpers
```

More detail: [`src/README.md`](src/README.md), [`src/db/README.md`](src/db/README.md), [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), [`docs/ADMIN-GUIDE.md`](docs/ADMIN-GUIDE.md).

## Before launch

- Replace the sample products, projects and contact details with real ones
- Set strong `ADMIN_PASSWORD` and `AUTH_SECRET` values
- Set `NEXT_PUBLIC_SITE_URL` to your domain
- Replace the "yourwebsite.com" placeholder in `public/commercial.html`

## Replacing the sample 3D robots

The robots in `src/components/showcase/robot-models.ts` are built in code as placeholders. Their names, specs, colours and **add-on prices** live in `src/components/showcase/showcase-data.ts` (the server uses these prices at checkout). Comparison rows, solutions and courses live in `src/lib/content.ts`. To show a real product, export it as a `.glb` file and load it with three.js `GLTFLoader` in `showcase-engine.ts`.

## Roadmap

- Online payment (SSLCommerz, bKash or Nagad) alongside cash on delivery
- Order notifications by email and SMS
- Image uploads for products and projects
- Bangla language version
