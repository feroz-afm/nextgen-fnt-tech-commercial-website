# Database

PostgreSQL, accessed with [Drizzle ORM](https://orm.drizzle.team). The schema is in `src/db/schema.ts`.

```mermaid
erDiagram
  products ||--o{ order_items : "ordered as"
  orders ||--|{ order_items : contains
  products {
    serial id
    varchar slug
    varchar name
    varchar category
    int price "taka, null = on request"
    int stock
    bool coming_soon
    bool active
  }
  orders {
    serial id
    varchar code "NG-XXXXXX"
    varchar customer_name
    varchar phone
    text address
    enum status
    int total
  }
  order_items {
    serial id
    int order_id
    int product_id
    varchar name "includes colour and add-ons"
    int price
    int qty
  }
  projects {
    serial id
    varchar title
    varchar category
    text video_url
  }
  posts {
    serial id
    varchar title
    text body
    bool published
  }
  messages {
    serial id
    varchar email
    varchar type "general, quote, demo, course, lab, partnership"
    text message
    bool read
  }
  subscribers {
    serial id
    varchar email
  }
```

## Order statuses

`pending` (New) → `confirmed` (To pack) → `processing` (Packed) → `shipped` → `delivered`, or `cancelled`.

## Changing the schema

1. Edit `src/db/schema.ts`.
2. Apply it:
   - quick: `npm run db:push`
   - with migration files: `npm run db:generate`, then apply the SQL in `drizzle/`.
3. Run the same command against the production database after deploying.

## Backups

Turn on automatic backups at your database host. Before big schema changes, take a manual backup (`pg_dump`).

## Sample data

`npm run db:seed` inserts starter content (labelled placeholder projects, the launch announcement and labelled sample news posts, plus the earlier shop products) from `src/lib/sample-data.ts`. It skips rows that already exist.
