# Contributing

Thanks for helping improve the NextGen FNT Tech website.

## Setup

1. Install Node.js 22 (see `.nvmrc`) and PostgreSQL.
2. `npm install`
3. `cp .env.example .env` and fill in the values.
4. `npm run db:push && npm run db:seed`
5. `npm run dev` and open http://localhost:3000

Full details: [docs/getting-started.md](docs/getting-started.md).

## Workflow

- Create a branch from `main`, for example `feature/bkash-payment` or `fix/cart-total`.
- Keep commits small and focused. Use [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat:` new feature, `fix:` bug fix, `docs:` documentation
  - `style:` visual or formatting change, `refactor:` code change without new behaviour
  - `chore:` tooling and setup
- Before opening a pull request, run:

  ```bash
  npm run typecheck
  npm run build
  ```

- Fill in the pull request template, including screenshots for visual changes.

## Code style

- TypeScript everywhere, with `strict` mode.
- Server code that touches the database goes in server components or server actions, never in client components.
- Prices and stock are always checked on the server. Never trust values sent from the browser.
- Tailwind CSS for styling. Shared classes (`btn`, `card`, `glass`, `kicker`) live in `src/app/globals.css`. See [docs/design-system.md](docs/design-system.md).
- Keep pages accessible: labels on inputs, `alt` text on images, keyboard-usable controls.

## Where things live

See [docs/project-structure.md](docs/project-structure.md).
