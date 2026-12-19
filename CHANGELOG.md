# Changelog

All notable changes to this website. Newest first.

## 19 December 2026 – Services page

### Added
- `/services`: five categories (Web Development, Software Development, AI & Machine Learning, Robotics & Automation, 3D Printing & Prototyping – coming soon), each with its services, who it is good for and an "Ask about this service" button that opens the contact form with the subject filled in. "Services" is in the menu, and the home page links to it.

## 19 December 2026 – Featured project: Victory Day display

### Added
- Our first real project on the home page and at the top of Projects: a 16 December Victory Day display made with an ESP32 and an OLED screen, shown as a video in a phone frame. It plays silently while on screen (not in calm mode); "Watch with sound" turns the sound on. Video in `public/videos/` (compressed to 2.7 MB).
- Closing banner on the home page: "Have a project in mind? Our team is ready to build it." next to the pixel-art workspace loop from the founder's GitHub profile (GIF converted to a 100 KB video; pauses in calm mode).

## 19 December 2026 – Four technology areas

### Changed
- Technology areas are now the four on the Fikron Group banner: AI & ML, Robotics & Automation, Software Development and Web Development. 3D Printing & Prototyping stays, shown as "Coming soon" in a wide card under the four.
- Computer Vision is no longer a separate area; project categories are AI & ML, Robotics, Software and Web Development.
- Home facts card shows 4 technology areas.

## 19 December 2026 – A technology company, not a research lab

### Changed
- Texts now describe what we build: AI and computer vision solutions, software and websites, robotics and automation.
- Technologies show "What we build" for each area; the Technologies page is titled "What we build."
- "How we work" with clients: Discover → Design → Develop → Deliver (home and about).
- Contact topics: a new project, a website or app, AI or computer vision, robotics or automation.
- Calls to action say "Start your project".


### Removed
- The Research page, the research section on the home page, the Research menu item and the research contact topic. NextGen FNT Tech is presented as a technology company. `/research` now redirects to `/technologies`.
- "Research" wording from the company texts, the vision and the news categories ("Research Update" is now "Company Update").

## 19 December 2026 – ASD-style redesign, English and Bangla

### Added
- New design in the family of the ASD Behavior Analysis BD site, with Phitron touches: light paper background, orange buttons, blue and teal tints, glass cards with pointer light and 3D tilt, turning CSS glass cube on every page, ticker, coloured footer with 3D hover chips.
- **English / বাংলা** switch on every page, with Bangla for all company pages (`src/i18n`).
- **Calm mode** switch that stops animations and pauses 3D; follows reduced motion.
- Home: founders hero with floating portraits and cards, dark 3D innovation sphere card, facts card, "From an idea to innovation" steps, research cards with status, projects & news, contact email draft.
- Contact: email draft helper (pick topics, open in email app or copy) next to the form.
- Projects: filter can be opened from a link (`/projects?category=Robotics`).
- Docs: English and Bangla guide, motion and calm mode guide; design system rewritten.

### Changed
- All three founders are shown as **Founder**.
- Floating glass header with a menu panel that describes each page.
- Inner pages use one frame: tinted title band, breadcrumb, 3D cube and a contact prompt.
- Project illustrations have a light version; the shop pages keep the dark one.
- The earlier shop and admin pages keep their dark look inside the new site.
- New Open Graph image.

### Removed
- Old dark background, hero slider, exploded view section, card slider and other unused components.

## December 2026 – Company website redesign

### Added
- Futuristic company design: dark glass panels, cyan and violet accents, Space Grotesk, Inter and JetBrains Mono.
- 3D innovation sphere on the home page that follows the mouse, with a CSS fallback for low-power devices.
- New pages: Technologies, Research & Innovation, Founders & Team, News & Updates.
- Founders section with photos of Md Feroz Ahmed, Md Toufic Hasan and Md Naim Babu (Co-Founders, Computer Science & Engineering).
- Projects filter by category and a project details dialog.
- Subject field in the contact form and in the admin inbox; email, phone and Facebook contact cards.
- Magnetic buttons, 3D tilt cards, page transitions and a scroll indicator.
- Open Graph image, per-page descriptions, new sitemap.
- Docs: contact form guide; updated design system and content editing.

### Changed
- Navigation: Home, About, Technologies, Research, Projects, Founders, Contact and a "Let's Talk" button.
- Starter projects and news posts are now clearly labelled placeholders and samples.
- `/services` now redirects to `/technologies` and `/blog` to `/news`.
- Earlier shop pages (products, configurator, compare, solutions, academy) are no longer linked or indexed; the code is kept.

### Fixed
- Mobile menu panel collapsed because the header's blur made it the containing block.

## December 2026 – Earlier

### Added
- Official Facebook page in the footer, contact and about pages, and in search-engine data.
- Organised documentation in `docs/`, contributing guide, security policy and GitHub templates.
- Animated site background: aurora glows, 3D grid floor and an AI node network that reacts to the mouse.
- Hex pattern page headers and a gradient sky with floor grid in the 3D scenes.
- 3D configurator (`/configure`) with add-ons, live price, share link and server-side pricing.
- Scroll exploded view of the NX-1 robot on the home page.
- 3D viewer, specs, in-the-box and FAQ on robot product pages.
- Compare, Solutions and Academy pages; demo, course and lab request types.
- Dropdown menus, newsletter signup and floating WhatsApp button.
- 3D "built piece by piece" hero, card-opening project slider.
- Neon admin login, glass dashboard with charts, drag-and-drop orders board.

### Changed
- Cards and panels are solid with a blur so text stays readable over the background.

## Earlier

- Full-stack rebuild with Next.js, TypeScript, Tailwind CSS, PostgreSQL and Drizzle ORM: catalog, cart, cash-on-delivery checkout, order tracking, blog, contact form and admin panel.
- First static HTML prototype and animated 60-second commercial (kept in `legacy/`).
