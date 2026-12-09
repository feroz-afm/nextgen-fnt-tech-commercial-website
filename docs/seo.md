# SEO

## What is built in

| Feature | Where |
| --- | --- |
| Page titles (`Page – NextGen FNT Tech`) and descriptions | `metadata` in each page and `src/app/layout.tsx` |
| Social preview image (Fikron banner) | `openGraph` in `layout.tsx` |
| Sitemap with pages, products and posts | `src/app/sitemap.ts` → `/sitemap.xml` |
| robots.txt (admin, checkout and order pages hidden) | `src/app/robots.ts` |
| Organisation data with logo and Facebook page | JSON-LD script in `layout.tsx` |
| Clean URLs (`/products/robotics-starter-kit`) | slugs in the database |

## After launch

1. Set `NEXT_PUBLIC_SITE_URL` to your real domain and redeploy.
2. Add the site to **Google Search Console** and submit `https://your-domain/sitemap.xml`.
3. Link the website from the Facebook page's "About" section, and the Facebook page from the site (already done).
4. Create a **Google Business Profile** with the same name, phone and address as the site.

## Writing for search

- Product names should say what they are: "Line Follower Robot Car" beats "LF-2".
- Write a real description for every product (two or three sentences).
- Blog about projects, workshops and competitions; each post is a new page Google can find.
- Use Bangla and English keywords people search for, such as "robotics kit Bangladesh" or "Arduino course Dhaka".
