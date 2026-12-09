# src/lib

Settings, content and server helpers.

| File | What it holds |
| --- | --- |
| `site.ts` | Company name, contact details, Facebook page, menu |
| `content.ts` | Compare rows, solutions and courses |
| `focus-areas.ts` | Services list |
| `sample-data.ts` | Sample products, projects and post (seed + preview without a database) |
| `data.ts` | Read queries for products, projects and posts (server only) |
| `orders.ts` | Order lookup by code + phone, status labels (server only) |
| `auth.ts` | Admin session cookie, password check, login rate limit (server only) |
| `admin.ts` | `adminDb()` guard and form helpers for admin actions |
| `validation.ts` | Zod schemas for checkout, contact and tracking |
| `format.ts` | Price, date and slug helpers |

Files that import `server-only` must never be imported by client components.
