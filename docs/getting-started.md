# Getting started

Run the website on your own computer.

## 1. Install the tools

- **Node.js 22** or newer. With nvm: `nvm use` (reads `.nvmrc`).
- **PostgreSQL** 14 or newer, locally or a free cloud database (Neon, Supabase).
- **Git**.

## 2. Get the code

```bash
git clone https://github.com/feroz-afm/nextgen-fnt-tech-commercial-website.git
cd nextgen-fnt-tech-commercial-website
npm install
```

## 3. Configure

```bash
cp .env.example .env
```

Open `.env` and set at least:

- `DATABASE_URL`: your PostgreSQL connection string
- `ADMIN_PASSWORD`: password for `/admin`
- `AUTH_SECRET`: a random string of 32+ characters (`openssl rand -base64 32`)

All settings: [environment-variables.md](environment-variables.md).

## 4. Create the database tables

```bash
npm run db:push    # creates the tables from src/db/schema.ts
npm run db:seed    # adds sample products, projects and a blog post
```

## 5. Start

```bash
npm run dev
```

Open http://localhost:3000. The admin panel is at http://localhost:3000/admin.

> Without `DATABASE_URL`, the public pages still open and show sample content, but checkout, forms and the admin panel need the database.

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run typecheck` | Check TypeScript types |
| `npm run db:push` | Apply schema changes to the database |
| `npm run db:generate` | Create SQL migration files |
| `npm run db:seed` | Insert sample content |
