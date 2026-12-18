# Content editing

Some content is edited in the admin panel, some in code files. After editing a code file, commit and push; Vercel redeploys.

## In the admin panel (`/admin`)

| Content | Admin page |
| --- | --- |
| Projects: title, category, description, image link, video link | Projects |
| News posts: title, category, excerpt, body, published | News |
| Contact messages (with subject) | Messages |

Project categories used by the filter: `AI & ML`, `Computer Vision`, `Robotics`, `Software`, `Web Development`, `Experimental`.

News categories: `Announcement`, `Research Update`, `New Project`, `Technology Insight`, `Upcoming Initiative`.

## In code

| Content | File |
| --- | --- |
| Company name, tagline, headline, vision, parent company, Facebook | `src/lib/site.ts` |
| Email and phone | `src/lib/site.ts` defaults, or `.env` (`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`) |
| Menu items | `src/lib/site.ts` → `navLinks`, `moreLinks` |
| Technologies (six areas, "coming soon") | `src/lib/technologies.ts` |
| Research areas | `src/lib/research.ts` |
| Founders: names, roles, departments, photos | `src/lib/founders.ts`, photos in `public/founders/` |
| About page text (approach, mission) | `src/app/about/page.tsx` |
| Starter content for a new database | `src/lib/sample-data.ts` |
| Logo, banner and share image | `public/images/logo.png`, `fikron-banner.png`, `og.jpg` |

## Placeholders to replace

The starter content is clearly labelled so visitors are never misled:

- **Projects** marked `Placeholder` (stored with `is_sample = true`). Delete them in admin → Projects as real projects are added.
- **News posts** marked `Sample` (`is_sample = true`). Delete them in admin → News and publish real updates.

If the live database was created before this redesign, it may still hold the earlier sample projects, posts and products. Delete those in the admin panel; new starter content is only added to an empty database.

## Founder photos

Portraits are 800 × 1000 JPEG (4:5). To change one, replace the file in `public/founders/` with the same name and size.

## Writing rules

- Do not add achievements, clients, statistics or institutions that are not real.
- Describe research as interests and questions until there are results to share.
- Keep "3D Printing & Prototyping" marked "Coming Soon" until it is available.
