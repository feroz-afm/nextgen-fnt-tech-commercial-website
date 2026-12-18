# SEO

## What is built in

| Feature | Where |
| --- | --- |
| Page titles (`Page – NextGen FNT Tech`) and descriptions | `metadata` in each page and `src/app/layout.tsx` |
| Social preview image 1200 × 630 (`public/images/og.jpg`) and Twitter card | `openGraph` / `twitter` in `layout.tsx` |
| Favicon from the logo | `icons` in `layout.tsx` |
| Sitemap with the company pages and news posts | `src/app/sitemap.ts` → `/sitemap.xml` |
| robots.txt (admin and earlier shop pages hidden) | `src/app/robots.ts` |
| Organisation data with logo and Facebook page | JSON-LD script in `layout.tsx` |
| Clean URLs (`/news/introducing-nextgen-fnt-tech`) and redirects (`/blog` → `/news`, `/services` → `/technologies`) | slugs in the database, `next.config.ts` |
| Alt text on logo and founder photos; lazy-loaded images below the fold | components |

## After launch

1. Set `NEXT_PUBLIC_SITE_URL` to your real domain and redeploy.
2. Add the site to **Google Search Console** and submit `https://your-domain/sitemap.xml`.
3. Link the website from the Facebook page's "About" section, and the Facebook page from the site (already done).
4. Create a **Google Business Profile** with the same name, phone and address as the site.

## Writing for search

- Project titles should say what they are: "Face mask detection with a webcam" beats "Project 3".
- Write a real description for every project and news post (two or three sentences).
- Post news about projects, workshops and competitions; each post is a new page Google can find.
- Use Bangla and English keywords people search for, such as "robotics kit Bangladesh" or "Arduino course Dhaka".
