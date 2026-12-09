import type { Metadata } from "next";
import { Configurator, type ConfigProduct } from "@/components/configurator/configurator";
import { showcaseModels } from "@/components/showcase/showcase-data";
import { listProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Configure your robot in 3D",
  description: "Choose a NextGen robot, its colour and add-ons in 3D, see the price live and order with cash on delivery.",
};
export const dynamic = "force-dynamic";

/**
 * 3D configurator page. Loads the products linked to each robot so the
 * configurator can show real base prices and stock.
 */
export default async function ConfigurePage() {
  const products = await listProducts();
  const bySlug: Record<string, ConfigProduct | undefined> = {};
  for (const m of showcaseModels) {
    const p = products.find((x) => x.slug === m.product);
    if (p) bySlug[m.product] = { productId: p.id, price: p.price, stock: p.stock, available: !p.comingSoon && p.stock > 0 };
  }
  return <Configurator products={bySlug} />;
}
