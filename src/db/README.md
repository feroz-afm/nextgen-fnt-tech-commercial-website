# db

Full guide with the entity diagram: [docs/database.md](../../docs/database.md).

Database layer, using Drizzle ORM with PostgreSQL.

- `schema.ts`: tables and types
- `index.ts`: lazily creates one shared client from `DATABASE_URL`
- `seed.ts`: inserts the sample content from `src/lib/sample-data.ts`

## Tables

| Table | Purpose |
| --- | --- |
| `products` | Catalog. `price` is whole taka, `null` means price on request |
| `orders` | One row per order: customer, address, status, total, payment method |
| `order_items` | Products in each order, with the price at the time of the order. Configured robots store the colour and add-ons in the name |
| `projects` | Projects gallery entries, with an optional video or image URL |
| `posts` | Blog posts, published or draft |
| `messages` | Contact form: questions, quotes, demo requests, course enrolments, lab requests |
| `subscribers` | Newsletter emails |

Order statuses: `pending` → `confirmed` → `processing` → `shipped` → `delivered`, or `cancelled`.

## Changing the schema

1. Edit `schema.ts`.
2. Run `npm run db:push` to apply it directly, or `npm run db:generate` to create a migration file in `drizzle/`.
