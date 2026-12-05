# Admin guide

Open `/admin` and sign in with the `ADMIN_PASSWORD` set on the server. After 5 wrong attempts, login is blocked for 15 minutes.

## Orders

- New orders arrive with the status **Order received**.
- Call the customer to confirm, then change the status to **Confirmed**, and later **Processing**, **Shipped** and **Delivered**.
- Customers see the status at `/track` with their order code and phone number.
- Use the filter buttons to see orders by status.

Payment is cash on delivery, so collect the total when the order is delivered.

## Products

- **Add a product**: name, category, price in taka (leave empty for "price on request"), stock, image URL and description.
- **Price and stock** can be changed in each row; click **Save**.
- **Visible** off hides a product from the shop without deleting it.
- **Coming soon** shows the product but blocks ordering.
- Stock goes down automatically when an order is placed.

## Messages

Contact and quote requests appear here. Unread messages are highlighted. Use **Reply by email** to answer.

## Projects and blog

- Projects: add a title, category, description and a video link. YouTube links play on the page.
- Blog: write a title, excerpt and body. Leave a blank line between paragraphs. Untick **Publish now** to save a draft.
