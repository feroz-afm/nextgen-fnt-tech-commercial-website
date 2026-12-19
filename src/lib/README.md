# src/lib

Settings, content and server helpers.

| File | What it holds |
| --- | --- |
| `site.ts` | Company name, contact details, Facebook page, menu, ticker words |
| `technologies.ts`, `research.ts`, `founders.ts` | The six technologies, five research areas and three founders |
| `categories.ts` | Project and news categories |
| `preferences.ts`, `preference-keys.ts` | Language and calm-mode hooks, and the startup script |
| `content.ts` | Compare rows, solutions and courses |
| `sample-data.ts` | Starter products, labelled placeholder projects and sample posts (seed + preview without a database) |
| `data.ts` | Read queries for products, projects and posts (server only) |
| `orders.ts` | Order lookup by code + phone, status labels (server only) |
| `auth.ts` | Admin session cookie, password check, login rate limit (server only) |
| `admin.ts` | `adminDb()` guard and form helpers for admin actions |
| `validation.ts` | Zod schemas for checkout, contact and tracking |
| `format.ts` | Price, date and slug helpers |

Files that import `server-only` must never be imported by client components.
