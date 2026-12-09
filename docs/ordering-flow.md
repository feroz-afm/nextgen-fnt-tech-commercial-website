# Ordering flow

How an order travels from a visitor to delivery. Payment is cash on delivery.

```mermaid
sequenceDiagram
  actor C as Customer
  participant B as Browser
  participant S as Server
  participant D as Database
  actor A as Admin
  C->>B: Add to cart / configure in 3D
  B->>B: Save cart in localStorage
  C->>B: Checkout (name, phone, address)
  B->>S: placeOrder(form + cart lines)
  S->>D: Load products by id
  S->>S: Validate colour, add-ons, stock; recalculate prices
  S->>D: Insert order + items, decrease stock (one transaction)
  S-->>B: Redirect to /order/NG-XXXXXX
  A->>S: Drag card on the orders board
  S->>D: Update status
  C->>S: /track with code + phone
  S-->>C: Current status
```

## Steps

1. **Cart.** Products and configured robots are stored in the browser (`nextgen-cart-v2`). Each configuration (colour + add-ons) is its own line.
2. **Checkout.** The form sends the customer's details and the cart lines (product id, quantity, colour, add-on ids). Prices from the browser are ignored.
3. **Server checks** (`src/app/checkout/actions.ts`):
   - product exists, is visible and not "coming soon"
   - colour and add-ons are valid for that robot
   - total quantity per product is in stock
   - unit price = database price + add-on prices from `showcase-data.ts`
4. **Save.** Order and items are written in a transaction, stock goes down, and the customer gets an order code like `NG-7M35LA`.
5. **Admin.** The order appears in **New** on the board. The admin calls the customer, then moves it through To pack → Packed → Shipped → Delivered.
6. **Tracking.** The customer opens `/track` and enters the code and phone number to see the status.

## Changing prices

- Base prices: admin panel → Products.
- Add-on prices: `src/components/showcase/showcase-data.ts`.

Orders already placed keep the price they were placed at.
