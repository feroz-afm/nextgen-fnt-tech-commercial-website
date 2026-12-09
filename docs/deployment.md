# Deployment

The site is a standard Next.js app with a PostgreSQL database.

## 1. Create the database

Use any PostgreSQL host, for example Neon, Supabase or Railway (all have free tiers). Copy the connection string.

## 2. Deploy the app

**Vercel (simplest)**
1. Import the GitHub repository in Vercel.
2. Add the environment variables from `.env.example`: `DATABASE_URL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL` and the contact values. Each one is explained in [environment-variables.md](environment-variables.md).
3. Deploy.

**Your own server (VPS)**
```bash
npm ci
npm run build
npm start            # runs on port 3000; put Nginx or Caddy in front for HTTPS
```
Use a process manager such as PM2 or systemd to keep it running.

## 3. Create the tables

From your computer, with `DATABASE_URL` pointing at the production database:
```bash
npm run db:push
npm run db:seed      # optional: sample content to edit or delete
```

## 4. Connect your domain

Add the domain in your host's settings, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Checklist

- [ ] Strong `ADMIN_PASSWORD` and a random `AUTH_SECRET` (`openssl rand -base64 32`)
- [ ] Real products, projects and contact details
- [ ] Database backups enabled at your host
- [ ] Test an order end to end: cart → checkout → admin → tracking (full list in [testing.md](testing.md))
- [ ] Add the website link to the [Facebook page](https://www.facebook.com/profile.php?id=61597350741435) "About" section
- [ ] Submit the sitemap in Google Search Console (see [seo.md](seo.md))
