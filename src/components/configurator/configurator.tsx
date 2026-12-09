"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import type { Progress, ShowcaseEngine } from "@/components/showcase/showcase-engine";
import { addonsTotal, showcaseModels } from "@/components/showcase/showcase-data";

export type ConfigProduct = { productId: number; price: number | null; stock: number; available: boolean };

const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;

/** Reads ?model=&color=&addons= so a configuration can be shared as a link. */
function readQuery() {
  const q = new URLSearchParams(window.location.search);
  const mi = Math.max(0, showcaseModels.findIndex((m) => m.id === q.get("model")));
  const model = showcaseModels[mi];
  const ci = Math.max(0, model.colors.findIndex((c) => c.name.toLowerCase() === q.get("color")?.toLowerCase()));
  const addons = (q.get("addons") ?? "").split(",").filter((id) => model.addons.some((a) => a.id === id));
  return { mi, ci, addons };
}

export function Configurator({ products }: { products: Record<string, ConfigProduct | undefined> }) {
  const router = useRouter();
  const { add } = useCart();
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ShowcaseEngine | null>(null);
  const [mi, setMi] = useState(0);
  const [ci, setCi] = useState(0);
  const [addons, setAddons] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);

  const model = showcaseModels[mi];
  const color = model.colors[ci];
  const product = products[model.product];
  const base = product?.price ?? null;
  const extra = addonsTotal(model, addons);
  const unit = base === null ? null : base + extra;
  const canOrder = Boolean(product?.available && base !== null);

  useEffect(() => {
    const initial = readQuery();
    setMi(initial.mi);
    setCi(initial.ci);
    setAddons(initial.addons);
    let cancelled = false;
    import("@/components/showcase/showcase-engine")
      .then(({ ShowcaseEngine }) => {
        if (cancelled || !stageRef.current) return;
        try {
          const engine = new ShowcaseEngine(stageRef.current, setProgress, { offset: false });
          engineRef.current = engine;
          const m = showcaseModels[initial.mi];
          engine.show(m.kind, m.colors[initial.ci].hex, initial.addons);
        } catch {
          setFailed(true);
        }
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  // Keep the link in the address bar in sync with the choices.
  useEffect(() => {
    const q = new URLSearchParams({ model: model.id, color: color.name.toLowerCase() });
    if (addons.length) q.set("addons", addons.join(","));
    window.history.replaceState(null, "", `?${q.toString()}`);
  }, [model, color, addons]);

  const pickModel = (i: number) => {
    if (i === mi) return;
    const m = showcaseModels[i];
    setMi(i);
    setCi(0);
    setAddons([]);
    engineRef.current?.show(m.kind, m.colors[0].hex, [], "all");
  };

  const pickColor = (i: number) => {
    setCi(i);
    engineRef.current?.setColor(model.colors[i].hex);
  };

  const toggleAddon = (id: string) => {
    const next = addons.includes(id) ? addons.filter((a) => a !== id) : [...addons, id];
    setAddons(next);
    const visualChange = model.addons.find((a) => a.id === id)?.part;
    if (visualChange) engineRef.current?.show(model.kind, color.hex, next, "new");
  };

  const addToCart = (goToCheckout: boolean) => {
    if (!product || !canOrder) return;
    const labels = model.addons.filter((a) => addons.includes(a.id)).map((a) => a.label);
    add(
      {
        productId: product.productId,
        slug: model.product,
        name: model.name,
        price: unit,
        color: color.hex,
        addons: [...addons].sort(),
        detail: [color.name, ...labels].join(" · "),
      },
      qty,
    );
    if (goToCheckout) router.push("/checkout");
    else setNotice(`Added ${qty} × ${model.name} to your cart.`);
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNotice("Link copied. Anyone with it sees this configuration.");
    } catch {
      setNotice(`Copy this link: ${window.location.href}`);
    }
  };

  return (
    <div className="grid lg:h-[calc(100vh-72px)] lg:grid-cols-[1fr_440px]">
      {/* 3D stage */}
      <div className="relative h-[52vh] min-h-[340px] overflow-hidden bg-[#0a0b1f] lg:h-full">
        <div ref={stageRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
        {failed && <div className="absolute inset-0 grid place-items-center text-mute">3D view is not supported in this browser.</div>}
        <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-start justify-between gap-4">
          <div>
            <span className="kicker">3D configurator</span>
            <p className="mt-1 text-2xl font-extrabold sm:text-3xl">{model.name}</p>
            <p className="text-sm text-mute">{color.name}{addons.length ? ` · ${addons.length} add-on${addons.length > 1 ? "s" : ""}` : ""}</p>
          </div>
          <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] text-mute backdrop-blur">
            {progress && !progress.done ? `Fitting · ${progress.label}` : "Drag to rotate"}
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-4 left-5 hidden gap-2 sm:flex">
          {model.specs.map((s) => (
            <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 backdrop-blur">
              <strong className="block text-lg leading-none">{s.value}</strong>
              <span className="text-[10px] uppercase tracking-widest text-mute">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Options panel */}
      <aside className="flex flex-col border-l border-white/10 bg-deep/80 lg:overflow-hidden">
        <div className="flex-1 space-y-8 p-6 lg:overflow-y-auto">
          <section>
            <h2 className="text-sm font-semibold text-mute">1 · Choose your robot</h2>
            <div className="mt-3 grid gap-2">
              {showcaseModels.map((m, i) => {
                const p = products[m.product];
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => pickModel(i)}
                    aria-pressed={i === mi}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                      i === mi ? "border-pink bg-pink/10" : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <span>
                      <strong className="block">{m.name}</strong>
                      <span className="text-xs text-mute">{m.specs.map((s) => s.value).join(" · ")}</span>
                    </span>
                    <span className="text-sm">{p?.price != null ? `From ${taka(p.price)}` : "Price on request"}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-mute">2 · Colour <span className="text-white">· {color.name}</span></h2>
            <div className="mt-3 flex gap-3">
              {model.colors.map((c, i) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => pickColor(i)}
                  aria-label={`Colour ${c.name}`}
                  aria-pressed={i === ci}
                  className={`h-11 w-11 rounded-full border-2 transition ${i === ci ? "scale-110 border-white" : "border-white/20 hover:border-white/50"}`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-mute">3 · Add-ons</h2>
            <div className="mt-3 grid gap-2">
              {model.addons.map((a) => {
                const on = addons.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => toggleAddon(a.id)}
                    aria-pressed={on}
                    className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                      on ? "border-pink bg-pink/10" : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border text-xs ${on ? "bg-brand border-transparent" : "border-white/30"}`}>
                      {on ? "✓" : ""}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <strong className="text-sm">{a.label}</strong>
                        {a.part && <span className="rounded-full border border-org/50 px-1.5 text-[10px] text-org">3D</span>}
                      </span>
                      <span className="mt-0.5 block text-xs text-mute">{a.description}</span>
                    </span>
                    <span className="text-sm">+{taka(a.price)}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-mute/70">Sample add-on prices. Final price is confirmed at checkout.</p>
          </section>
        </div>

        {/* Summary, always visible */}
        <div className="sticky bottom-0 z-10 border-t border-white/10 bg-[#0e0f2a]/95 p-6 backdrop-blur lg:static">
          <dl className="grid gap-1 text-sm">
            <div className="flex justify-between text-mute">
              <dt>{model.name}</dt>
              <dd>{base === null ? "On request" : taka(base)}</dd>
            </div>
            {model.addons.filter((a) => addons.includes(a.id)).map((a) => (
              <div key={a.id} className="flex justify-between text-mute">
                <dt>+ {a.label}</dt>
                <dd>{taka(a.price)}</dd>
              </div>
            ))}
            <div className="mt-2 flex items-baseline justify-between border-t border-white/10 pt-2">
              <dt className="font-semibold">Total{qty > 1 ? ` × ${qty}` : ""}</dt>
              <dd className="text-2xl font-extrabold">{unit === null ? "On request" : taka(unit * qty)}</dd>
            </div>
          </dl>
          <p className="mt-1 text-xs text-mute">Cash on delivery · delivery charge confirmed by phone</p>

          {canOrder ? (
            <div className="mt-4 flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={Math.max(1, Math.min(99, product?.stock ?? 1))}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
                className="w-20"
                aria-label="Quantity"
              />
              <button type="button" onClick={() => addToCart(false)} className="btn btn-ghost flex-1 px-4 py-3 text-sm">Add to cart</button>
              <button type="button" onClick={() => addToCart(true)} className="btn btn-primary flex-1 px-4 py-3 text-sm">Buy now</button>
            </div>
          ) : (
            <Link href={`/contact?type=quote&product=${model.product}`} className="btn btn-primary mt-4 w-full">Request a quote</Link>
          )}
          <div className="mt-3 flex items-center justify-between text-xs">
            <button type="button" onClick={share} className="text-pink">Share this configuration</button>
            <Link href="/compare" className="text-mute hover:text-white">Compare robots →</Link>
          </div>
          {notice && (
            <p role="status" className="mt-3 rounded-xl border border-org/40 bg-org/10 px-3 py-2 text-xs">
              {notice} {notice.startsWith("Added") && <Link href="/cart" className="underline">View cart</Link>}
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
