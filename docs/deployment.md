# Deployment

The site is a standard Next.js app with a PostgreSQL database.

## Vercel + Neon (recommended)

Vercel hosts the site; Neon (from the Vercel Marketplace) is a free PostgreSQL database.

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. **Add New → Project**, pick `nextgen-fnt-tech-commercial-website`, and click **Import**. Leave the build settings as they are.
3. Before deploying, open **Environment Variables** and add:

   | Name | Value |
   | --- | --- |
   | `ADMIN_PASSWORD` | a strong password for `/admin` |
   | `AUTH_SECRET` | 32+ random characters (`openssl rand -base64 32`) |

4. Click **Deploy**. The first deploy works without a database (sample products, no ordering).
5. Add the database: project → **Storage → Create Database → Neon (Postgres)** → connect it to the project. This adds `DATABASE_URL` automatically.
6. **Deployments → ⋯ → Redeploy.** During the build, `scripts/prepare-db.mjs` creates the tables and, on a new database, adds the sample content. No commands needed.
7. Copy your live address (for example `https://nextgen-fnt-tech.vercel.app`), add it as `NEXT_PUBLIC_SITE_URL`, and redeploy once more.

After this, every push to `main` deploys automatically.

> The build step never forces a schema change that would delete data: if one is needed, the build stops so you can review it.

## Other hosts

Any PostgreSQL host works (Neon, Supabase, Railway). Set `DATABASE_URL`, `ADMIN_PASSWORD` and `AUTH_SECRET`, then build with `npm run vercel-build` (or `npm run build` after creating the tables yourself, below).

**Your own server (VPS)**
```bash
npm ci
npm run build
npm start            # runs on port 3000; put Nginx or Caddy in front for HTTPS
```
Use a process manager such as PM2 or systemd to keep it running.

## Creating the tables by hand

Only needed outside Vercel. From your computer, with `DATABASE_URL` pointing at the production database:
```bash
npm run db:push
npm run db:seed      # optional: sample content to edit or delete
```

## Connect your domain

Add the domain in your host's settings, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Checklist

- [ ] Strong `ADMIN_PASSWORD` and a random `AUTH_SECRET` (`openssl rand -base64 32`)
- [ ] Real products, projects and contact details
- [ ] Database backups enabled at your host
- [ ] Test an order end to end: cart → checkout → admin → tracking (full list in [testing.md](testing.md))
- [ ] Add the website link to the [Facebook page](https://www.facebook.com/profile.php?id=61597350741435) "About" section
- [ ] Submit the sitemap in Google Search Console (see [seo.md](seo.md))
