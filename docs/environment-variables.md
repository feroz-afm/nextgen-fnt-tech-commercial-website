# Environment variables

Settings live in `.env` (copy `.env.example`). On Vercel or another host, add them in the project settings. Never commit `.env`.

## Required

| Variable | Example | Used for |
| --- | --- | --- |
| `DATABASE_URL` | `postgres://user:pass@host:5432/nextgen` | All orders, products, messages and admin data |
| `ADMIN_PASSWORD` | a long, unique password | Signing in at `/admin` |
| `AUTH_SECRET` | 32+ random characters | Signing the admin session cookie. Changing it signs everyone out |

## Public site settings

Variables starting with `NEXT_PUBLIC_` are visible in the browser. Do not put secrets in them.

| Variable | Example | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://nextgenfnt.com` | Links in the sitemap, social previews and structured data |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `info@nextgenfnt.com` | Footer and contact page |
| `NEXT_PUBLIC_CONTACT_PHONE` | `+880 1XXX XXXXXX` | Footer and contact page |
| `NEXT_PUBLIC_WHATSAPP` | `8801XXXXXXXXX` | Floating WhatsApp button (digits only, with country code). Leave empty to hide the button |

## Not in .env

The Facebook page link is set in code, in `src/lib/site.ts` (`site.social.facebook`), because it rarely changes.

## After changing variables

- Locally: restart `npm run dev`.
- On a host: redeploy, because `NEXT_PUBLIC_` values are built into the pages.
