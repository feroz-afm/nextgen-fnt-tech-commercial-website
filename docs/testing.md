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

### Company pages
- [ ] Every page in the menu opens; no sideways scrolling on a phone
- [ ] Header: menu opens and closes on a phone, "Let's Talk" opens Contact
- [ ] `EN | বাংলা`: the whole page switches language; the choice stays after reload
- [ ] Calm mode stops the animations and the 3D sphere; it stays after reload
- [ ] Home: the 3D sphere follows the mouse; on a weak phone a still sphere shows
- [ ] Technologies: "Learn More" jumps to the right section; 3D Printing says "Coming soon"
- [ ] Projects: filters work; `?category=Robotics` opens filtered; "View Details" opens and closes
- [ ] Placeholder projects and sample news posts show their labels
- [ ] Founders: three equal cards with the right names and photos
- [ ] Contact: empty form shows errors; a filled form shows "Thank you" and appears in Admin → Messages
- [ ] Contact: "Open in email app" opens a draft to nextgenfnt@gmail.com

### Bangla check

With the site running, this Playwright script lists any English text still visible in Bangla mode (names and emails are expected):

```python
await ctx.add_init_script("localStorage.setItem('ng-lang','bn')")
# for each page: walk visible text nodes and print those with Latin letters
```

### Shop (earlier pages)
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
- [ ] Newsletter signup (shop pages) shows a thank-you message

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
- [ ] Pages readable with calm mode on and with reduced motion
