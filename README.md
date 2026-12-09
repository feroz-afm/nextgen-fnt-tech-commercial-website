<div align="center">

<img src="public/images/logo.png" alt="NextGen FNT Tech logo" width="96">

# NextGen FNT Tech – Company Website

**Ideas Into Innovation.** · A Fikron Group company

Robotics, AI and software company website with a 3D robot showcase, 3D configurator, online ordering and an admin panel.

[Facebook](https://www.facebook.com/profile.php?id=61597350741435) · [Documentation](docs/README.md) · [Getting started](docs/getting-started.md) · [Admin guide](docs/admin-guide.md)

</div>

![NextGen FNT Tech home page with a 3D robot built piece by piece](docs/images/home-hero.jpg)

## Features

### 3D experience
| | |
| --- | --- |
| ![Configurator](docs/images/configurator.jpg) | **3D configurator** (`/configure`): choose a robot, colour and add-ons (arm, camera, battery, LiDAR, case, training). Add-ons fly onto the model, the price updates live, and the configuration can be shared as a link. |
| ![Exploded view](docs/images/exploded-view.jpg) | **Scroll exploded view**: the robot opens into stacked layers while each part is explained. Plus a 3D viewer on every robot product page and the "built piece by piece" hero. |

### Shop and orders
- Catalog with search and categories, product pages with specs, in-the-box and FAQ
- Cart in the browser, cash-on-delivery checkout, **server-side pricing** for every item and add-on
- Order confirmation and tracking with order code + phone number
- Compare robots side by side

### Company and learning
- Solutions by industry (education, industry, agriculture, research) with demo requests
- Academy: courses, workshops and school lab setup with an enrolment form
- Projects slider and gallery, blog, contact and quote form, newsletter
- Facebook page in the footer, contact and about pages; floating WhatsApp button

### Admin panel (`/admin`)
| | |
| --- | --- |
| ![Dashboard](docs/images/admin-dashboard.jpg) | **Dashboard**: sales today and for 14 days, revenue/orders chart, delivery donut, stock watch. |
| ![Orders board](docs/images/orders-board.jpg) | **Orders board**: drag orders New → To pack → Packed → Shipped → Delivered. Plus products, messages, newsletter list, projects and blog. |

### Look and feel
Animated aurora background with a 3D grid floor and an AI node network, hex-pattern page headers, glass panels and a neon admin login. Animations stop for visitors who turn on reduced motion.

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
