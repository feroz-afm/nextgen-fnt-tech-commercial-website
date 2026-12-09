# Testing

## Automatic checks

GitHub Actions (`.github/workflows/ci.yml`) runs on every push to `main` and every pull request:

```bash
npm ci
npm run typecheck
npm run build
```

Run the same two commands locally before pushing.

## Release checklist

Test on a desktop browser **and** a phone, against a test database.

### Shop
- [ ] Home page: 3D robot assembles; arrows, colours and drag work
- [ ] Scroll the exploded view: robot opens into layers, part labels change
- [ ] Products: search and category filters work
- [ ] Product page: 3D viewer, add to cart, FAQ opens
- [ ] Configurator: pick robot, colour, add-ons; total updates; share link reopens the same choices
- [ ] Cart: change quantity, remove item, totals correct

### Orders
- [ ] Checkout with missing fields shows errors
- [ ] Checkout succeeds and shows an order code; cart empties
- [ ] Configured robot order shows colour and add-ons and the right price
- [ ] `/track` with wrong phone hides the order; right phone shows it
- [ ] Stock goes down after an order

### Forms
- [ ] Contact form sends each type (question, quote, demo, course, lab)
- [ ] Newsletter signup shows a thank-you message

### Admin
- [ ] Wrong password is refused; right password opens the dashboard
- [ ] Dashboard numbers and chart load
- [ ] Drag an order to another column; status menu also works; customer sees it on `/track`
- [ ] Add and edit a product; it appears in the shop
- [ ] Messages and subscribers are listed
- [ ] Sign out, then `/admin` asks for the password again

### Everywhere
- [ ] Footer and contact page open the Facebook page in a new tab
- [ ] No errors in the browser console
- [ ] Pages readable with animations turned off (reduced motion)
