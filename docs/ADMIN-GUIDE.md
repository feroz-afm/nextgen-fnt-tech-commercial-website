# Admin guide

Open `/admin` and sign in with the `ADMIN_PASSWORD` set on the server. After 5 wrong attempts, login is blocked for 15 minutes.

## Orders

The orders page is a board with five columns:

| Column | Status | What to do |
| --- | --- | --- |
| New | pending | Call the customer to confirm |
| To pack | confirmed | Pack the items |
| Packed | processing | Hand over to the courier |
| Shipped | shipped | Wait for delivery |
| Delivered | delivered | Cash collected |

- Drag a card to another column, or change it from the menu on the card (works on phones too).
- Click **Details** on a card to see the address, email and notes.
- Cancelled orders are listed under the board, with a button to restore them.
- Customers see the status at `/track` with their order code and phone number.

Payment is cash on delivery, so collect the total when the order is delivered.

## Products

- **Add a product**: name, category, price in taka (leave empty for "price on request"), stock, image URL and description.
- **Price and stock** can be changed in each row; click **Save**.
- **Visible** off hides a product from the shop without deleting it.
- **Coming soon** shows the product but blocks ordering.
- Stock goes down automatically when an order is placed.

## Messages

Questions, quote requests, demo requests, course enrolments and lab/workshop requests appear here, labelled by type. Unread messages are highlighted. Use **Reply by email** to answer.

Newsletter subscribers are listed at the top of the page; copy the list into your email tool.

## Configured robots

Orders from the 3D configurator show the colour and add-ons in the item name, for example "Robotics Starter Kit · Magenta · Robotic arm". The add-on prices are set in `src/components/showcase/showcase-data.ts`.

## Projects and blog

- Projects: add a title, category, description and a video link. YouTube links play on the page.
- Blog: write a title, excerpt and body. Leave a blank line between paragraphs. Untick **Publish now** to save a draft.
