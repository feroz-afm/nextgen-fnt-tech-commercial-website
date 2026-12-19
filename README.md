<div align="center">

<img src="public/images/logo.png" alt="NextGen FNT Tech logo" width="96">

# NextGen FNT Tech – Company Website

**Ideas Into Innovation.** · A Fikron Group Company

*Engineering Tomorrow. Innovating Today.*

[Live site](https://nextgen-fnt-tech-commercial-website.vercel.app) · [Facebook](https://www.facebook.com/profile.php?id=61597350741435) · [Documentation](docs/README.md) · [Getting started](docs/getting-started.md)

</div>

![NextGen FNT Tech home page with the three founders](docs/images/home-hero.jpg)

## About

NextGen FNT Tech is focused on exploring emerging technologies, developing innovative ideas, and building practical solutions through creativity and engineering. It was founded by **Md Feroz Ahmed**, **Md Toufic Hasan** and **Md Naim Babu**, Founders and Computer Science & Engineering students.

## Pages

| Page | What it shows |
| --- | --- |
| Home `/` | Founders hero with 3D tilt, who we are with the interactive 3D sphere, technologies, way of working, founders, projects, news and contact |
| Services `/services` | Five service categories (web, software, AI & ML, robotics & automation, 3D printing coming soon) with "Ask about this service" buttons |
| About `/about` | Who we are, what we do, how we work, vision, mission |
| Technologies `/technologies` | Four areas: AI & ML, Robotics & Automation, Software Development, Web Development. 3D Printing & Prototyping is coming soon |
| Projects `/projects` | Category filter and cards with a details dialog. Placeholders are labelled until real projects are added |
| Founders `/founders` | The three founders with their photos |
| News `/news` | Announcements, company updates, projects, insights and initiatives. Sample posts are labelled |
| Contact `/contact` | Email, phone, Facebook and a contact form saved to the admin inbox |
| Admin `/admin` | Projects, news posts and messages (plus the earlier shop tools) |

## Design

The same design family as the **ASD Behavior Analysis BD** site, with touches from **Phitron**: a light paper background, orange buttons, blue and teal tints, glass cards that light up and tilt under the mouse, a turning 3D glass cube on every page, a three.js innovation sphere on the home page, a scrolling ticker and a coloured footer. Space Grotesk headings, Inter body text, Geist Mono labels and Noto Sans Bengali for Bangla.

- **English and বাংলা:** the switch in the header changes every page instantly ([docs/i18n.md](docs/i18n.md)).
- **Calm mode:** one button stops all animation and 3D motion; it also follows the device's reduced-motion setting.
- The earlier shop and admin pages keep their dark look.

See [docs/design-system.md](docs/design-system.md).

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| 3D | three.js and CSS 3D |
| Icons | lucide-react |
| Languages | English and Bangla (`src/i18n`) |
| Database | PostgreSQL + Drizzle ORM |
| Validation & auth | Zod, signed JWT cookie (jose) |
| Hosting | Vercel |

## Quick start

```bash
npm install
cp .env.example .env      # set DATABASE_URL, ADMIN_PASSWORD, AUTH_SECRET
npm run db:push           # create tables
npm run db:seed           # starter content (labelled placeholders)
npm run dev               # http://localhost:3000  (admin: /admin)
```

The site also runs without a database: it shows the starter content and the contact form asks visitors to email instead.

## Deploy

Push to `main` and Vercel builds automatically. `npm run vercel-build` updates the database tables and adds starter content to an empty database before `next build`. Set `DATABASE_URL`, `ADMIN_PASSWORD`, `AUTH_SECRET` and `NEXT_PUBLIC_SITE_URL` in Vercel. Full guide: [docs/deployment.md](docs/deployment.md).

## Documentation

| Topic | Guide |
| --- | --- |
| Run it locally | [Getting started](docs/getting-started.md) · [Environment variables](docs/environment-variables.md) |
| Put it online | [Deployment](docs/deployment.md) |
| Edit content | [Content editing](docs/content-editing.md) · [Contact form](docs/contact-form.md) · [Admin guide](docs/admin-guide.md) |
| Understand the code | [Architecture](docs/architecture.md) · [Project structure](docs/project-structure.md) · [Database](docs/database.md) |
| Quality | [Design system](docs/design-system.md) · [English and Bangla](docs/i18n.md) · [Motion](docs/motion.md) · [Brand](docs/brand.md) · [SEO](docs/seo.md) · [Security](docs/security.md) · [Performance & accessibility](docs/performance-accessibility.md) · [Testing](docs/testing.md) |

Full index: [docs/README.md](docs/README.md). Changes: [CHANGELOG.md](CHANGELOG.md).

## Contact

**NextGen FNT Tech**, A Fikron Group Company · Bangladesh

- Email: [nextgenfnt@gmail.com](mailto:nextgenfnt@gmail.com)
- Phone: [01411682959](tel:01411682959)
- Facebook: [NextGen FNT Tech](https://www.facebook.com/profile.php?id=61597350741435)
