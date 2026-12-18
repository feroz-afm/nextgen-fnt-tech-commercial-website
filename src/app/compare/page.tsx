import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { showcaseModels } from "@/components/showcase/showcase-data";
import { listProducts } from "@/lib/data";
import { compareDetails } from "@/lib/content";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Compare robots", description: "Compare NextGen robots side by side." };
export const dynamic = "force-dynamic";

/** Compare robots side by side: prices from the database, rows from `lib/content.ts`. */
export default async function ComparePage() {
  const products = await listProducts();
  const rows = Object.keys(compareDetails[showcaseModels[0].id]);

  return (
    <>
      <PageHero
        kicker="Compare"
        title={<>Which robot is <span className="text-gradient">right for you?</span></>}
        lead="Compare our robots side by side, then build yours in 3D."
      />
      <section className="container-x pb-20">
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#101827]/70 backdrop-blur-md">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr>
                <th className="w-44 p-5" />
                {showcaseModels.map((m) => {
                  const p = products.find((x) => x.slug === m.product);
                  return (
                    <th key={m.id} className="p-5 align-top">
                      <div className="bg-brand mb-3 h-1 w-10 rounded-full" />
                      <p className="text-xl font-extrabold">{m.name}</p>
                      <p className="mt-1 font-normal text-mute">{m.tagline}</p>
                      <p className="mt-3 text-lg">{p ? formatPrice(p.price) : "Price on request"}</p>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/10">
                <th className="p-5 font-normal text-mute">Highlights</th>
                {showcaseModels.map((m) => (
                  <td key={m.id} className="p-5">
                    <div className="flex flex-wrap gap-2">
                      {m.specs.map((s) => (
                        <span key={s.label} className="rounded-lg border border-white/10 px-2 py-1 text-xs">
                          <strong>{s.value}</strong> <span className="text-mute">{s.label}</span>
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              {rows.map((row) => (
                <tr key={row} className="border-t border-white/10">
                  <th className="p-5 font-normal text-mute">{row}</th>
                  {showcaseModels.map((m) => (
                    <td key={m.id} className="p-5">{compareDetails[m.id]?.[row] ?? "—"}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-white/10">
                <th className="p-5 font-normal text-mute">Add-ons</th>
                {showcaseModels.map((m) => (
                  <td key={m.id} className="p-5 text-mute">{m.addons.map((a) => a.label).join(", ")}</td>
                ))}
              </tr>
              <tr className="border-t border-white/10">
                <th className="p-5" />
                {showcaseModels.map((m) => (
                  <td key={m.id} className="p-5">
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/configure?model=${m.id}`} className="btn btn-primary px-4 py-2 text-sm">Build in 3D</Link>
                      <Link href={`/products/${m.product}`} className="btn btn-ghost px-4 py-2 text-sm">Details</Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-mute">Specs shown are sample values.</p>
      </section>
    </>
  );
}
