# 3D configurator

Page: `/configure`. Code: `src/components/configurator/configurator.tsx` and `src/app/configure/page.tsx`.

![3D configurator](images/configurator.jpg)

## What the customer does

1. **Choose a robot**: NX-1 Rover, Vision Scout or Line Racer.
2. **Choose a colour**: the 3D body changes instantly.
3. **Pick add-ons**: ones marked **3D** (arm, camera, battery, LiDAR) fly onto the model.
4. **Check the summary**: base price + add-ons = total, with quantity.
5. **Add to cart** or **Buy now** (goes straight to checkout).
6. **Share this configuration** copies a link like
   `/configure?model=nx-1&color=magenta&addons=arm,camera`.

On phones the 3D view sits on top and the total with the Buy button stays pinned to the bottom of the screen.

<img src="images/mobile-configurator.jpg" alt="Configurator on a phone" width="260">

## Prices

- **Base price** comes from the product in the database (admin → Products). Each robot is linked to a product by `product` slug in `showcase-data.ts`:

  | Robot | Product slug |
  | --- | --- |
  | NX-1 Rover | `robotics-starter-kit` |
  | Vision Scout | `ai-vision-module` |
  | Line Racer | `line-follower-car` |

- **Add-on prices** are in `showcase-data.ts` (`addons`). The server uses the same file at checkout, so the price the customer sees and the price saved always match.

If a robot's product is missing, hidden, out of stock or has no price, the configurator shows **Request a quote** instead of ordering buttons.

## Adding an add-on

In `showcase-data.ts`, add to a robot's `addons` list:

```ts
{ id: "solar", label: "Solar panel", description: "Top-mounted panel for outdoor runs", price: 2200 }
```

- `id` must be unique for that robot (it is stored in carts and links).
- Add `part: "arm" | "battery" | "camera" | "lidar"` to show an existing 3D part. A new kind of part needs a new block in `robot-models.ts`.

## What is saved with the order

The order item name includes the choices, for example
`Robotics Starter Kit · Magenta · Robotic arm · AI camera pod`, and the unit price includes the add-ons.
