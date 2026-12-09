# src/components/admin

- `admin-nav.tsx`: sidebar links with icons, highlights the current page and shows unread messages
- `charts.tsx`: dashboard charts in plain SVG (no chart library):
  - `SalesChart`: area chart with Revenue/Orders toggle and hover readout
  - `Bars`: small bar sparkline
  - `Donut`: ring progress

The pages that use them are in `src/app/admin/(panel)/`. How to use the panel: [docs/admin-guide.md](../../../docs/admin-guide.md).
