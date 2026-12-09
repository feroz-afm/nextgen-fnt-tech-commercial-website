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

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| 3D | three.js with bloom post-processing |
| Database | PostgreSQL + Drizzle ORM |
| Validation & auth | Zod, signed JWT cookie (jose) |
| CI | GitHub Actions: typecheck and build |

## Quick start

```bash
npm install
cp .env.example .env      # set DATABASE_URL, ADMIN_PASSWORD, AUTH_SECRET
npm run db:push           # create tables
npm run db:seed           # sample content
npm run dev               # http://localhost:3000  (admin: /admin)
```

Step-by-step: [docs/getting-started.md](docs/getting-started.md).

## Documentation

| Topic | Guide |
| --- | --- |
| Run it locally | [Getting started](docs/getting-started.md) · [Environment variables](docs/environment-variables.md) |
| Put it online | [Deployment](docs/deployment.md) |
| Run the business | [Admin guide](docs/admin-guide.md) · [Content editing](docs/content-editing.md) |
| Understand the code | [Architecture](docs/architecture.md) · [Project structure](docs/project-structure.md) · [Database](docs/database.md) · [Ordering flow](docs/ordering-flow.md) |
| 3D | [3D showcase](docs/3d-showcase.md) · [Configurator](docs/configurator.md) · [Animated background](docs/animated-background.md) |
| Quality | [Design system](docs/design-system.md) · [Brand](docs/brand.md) · [SEO](docs/seo.md) · [Security](docs/security.md) · [Performance & accessibility](docs/performance-accessibility.md) · [Testing](docs/testing.md) · [Troubleshooting](docs/troubleshooting.md) |

Full index: [docs/README.md](docs/README.md). Contributing: [CONTRIBUTING.md](CONTRIBUTING.md). Changes: [CHANGELOG.md](CHANGELOG.md).

## Before launch

- Replace the sample products, robot specs, add-on prices, courses and contact details ([content editing](docs/content-editing.md))
- Set strong `ADMIN_PASSWORD` and `AUTH_SECRET` values
- Set `NEXT_PUBLIC_SITE_URL` to your domain and submit the sitemap ([SEO](docs/seo.md))

## Roadmap

Online payment (bKash, Nagad, SSLCommerz), SMS/email notifications, image uploads, real 3D models and a Bangla version. Details: [docs/roadmap.md](docs/roadmap.md).

## Contact

**NextGen FNT Tech**, a Fikron Group company · Dhaka, Bangladesh

- Facebook: [facebook.com/NextGen FNT Tech](https://www.facebook.com/profile.php?id=61597350741435)
- Orders, quotes, demos and courses: use the contact page on the website or message us on Facebook.
