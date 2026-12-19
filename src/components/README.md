# src/components

Reusable UI. Files with `"use client"` run in the browser.

| Folder / file | What it is |
| --- | --- |
| `ui/` | Design-system pieces: section headings, badge, glass cube (`scene-3d`), ticker, language and calm-mode switches, `PointerFX` |
| `home/` | Home page sections: hero, who we are + 3D sphere card, way of working, research, founders, projects & news |
| `site-header.tsx`, `mobile-menu.tsx`, `site-footer.tsx` | Floating header, mobile menu, coloured footer |
| `page-shell.tsx` | Inner-page frame: tinted title band, breadcrumb, cube, contact prompt |
| `tech-card.tsx`, `tech-icon.tsx` | Technology cards and icons |
| `founder-card.tsx` | Founder photo card |
| `research-icon.tsx` | Research area icons |
| `inquiry-panel.tsx` | Topic chips and a ready email draft |
| `project-art.tsx` | Line illustrations when a project has no photo (light or dark) |
| `reveal.tsx` | Fade-in on scroll (shows at once in calm mode) |
| `legacy.tsx` | Dark wrapper for the earlier shop and admin pages |
| `page-hero.tsx` | Dark title block used by the earlier shop pages |
| `showcase/`, `configurator/` | three.js robots, product viewer and configurator (shop pages) |
| `cart/`, `newsletter/`, `order-details.tsx` | Shop: cart, newsletter, order status |
| `admin/` | Admin sidebar and dashboard charts |
| `social-links.tsx`, `whatsapp-button.tsx`, `field-error.tsx` | Facebook icon, WhatsApp button, form error text |

Styling uses the shared classes described in [docs/design-system.md](../../docs/design-system.md). Text goes through `<T>` for Bangla ([docs/i18n.md](../../docs/i18n.md)).
