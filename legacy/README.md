> **Archived.** This is the first static prototype, kept for reference. The live website is the Next.js app in the repository root; see the [main README](../README.md).

# NextGen FNT Tech – Company Website

Static multi-page website for NextGen FNT Tech, a Fikron Group company.

**Ideas Into Innovation.**

Built with HTML, CSS and vanilla JavaScript. No build step is needed.

## Structure

```
.
├── index.html        Home page
├── about.html        About page
├── services.html     Services page
├── products.html     Product catalog
├── order.html        Order form
├── projects.html     Demo projects gallery
├── contact.html      Contact and quote form
├── commercial.html   Animated 60-second commercial
├── css/
│   └── style.css     Shared styles
├── js/
│   └── main.js       Menu, forms and product pre-selection
└── images/
    ├── logo.png
    └── fikron-banner.png
```

Each folder has its own README that describes its contents.

## Running locally

Open `index.html` in a browser, or serve the folder with any static server:

```
npx serve .
```

## Deploying

The site is plain static files, so it can be hosted on GitHub Pages, Netlify or Vercel. Point the host at the repository root, where `index.html` lives.

Before launch, replace the placeholders: product names and prices, demo videos, contact details, and the "yourwebsite.com" URL on the commercial's end card.
