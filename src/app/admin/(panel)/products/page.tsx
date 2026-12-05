import { desc } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { createProduct, deleteProduct, updateProduct } from "./actions";

export default async function AdminProductsPage() {
  const db = await adminDb();
  if (!db) return null;
  const products = await db.select().from(schema.products).orderBy(desc(schema.products.createdAt));

  return (
    <div>
      <h1 className="text-3xl font-bold">Products</h1>

      <details className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <summary className="cursor-pointer font-semibold">Add a product</summary>
        <form action={createProduct} className="mt-5 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Name *<input name="name" required /></label>
            <label>Category<input name="category" placeholder="Robotics" /></label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label>Price (৳, empty = on request)<input name="price" type="number" min={0} /></label>
            <label>Stock<input name="stock" type="number" min={0} defaultValue={0} /></label>
            <label>Slug (optional)<input name="slug" placeholder="auto from name" /></label>
          </div>
          <label>Image URL<input name="image" type="url" placeholder="https://…" /></label>
          <label>Summary<input name="summary" /></label>
          <label>Description<textarea name="description" rows={4} /></label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="comingSoon" className="w-auto" /> Coming soon
          </label>
          <button className="btn btn-primary justify-self-start">Add product</button>
        </form>
      </details>

      <div className="mt-6 grid gap-3">
        {products.length === 0 && <p className="text-mute">No products yet.</p>}
        {products.map((p) => (
          <div key={p.id} className="rounded-2xl border border-white/10 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <strong>{p.name}</strong> <span className="text-sm text-mute">· {p.category} · /{p.slug}</span>
              </div>
              <form action={deleteProduct}>
                <input type="hidden" name="id" value={p.id} />
                <button className="text-sm text-mute hover:text-pink">Delete</button>
              </form>
            </div>
            <form action={updateProduct} className="mt-3 flex flex-wrap items-end gap-4">
              <input type="hidden" name="id" value={p.id} />
              <label className="w-36">Price (৳)<input name="price" type="number" min={0} defaultValue={p.price ?? ""} /></label>
              <label className="w-28">Stock<input name="stock" type="number" min={0} defaultValue={p.stock} /></label>
              <label className="flex items-center gap-2 pb-3">
                <input type="checkbox" name="active" defaultChecked={p.active} className="w-auto" /> Visible
              </label>
              <label className="flex items-center gap-2 pb-3">
                <input type="checkbox" name="comingSoon" defaultChecked={p.comingSoon} className="w-auto" /> Coming soon
              </label>
              <button className="btn btn-ghost py-2.5 text-sm">Save</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
