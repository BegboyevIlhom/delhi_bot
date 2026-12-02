import { useEffect, useMemo, useState } from "react";
import { Check, ChevronLeft, Minus, Plus, Search, ShoppingBag, Star, Trash2, X } from "lucide-react";
import { categories, products } from "../data/catalog";
import { formatPrice, site } from "../config/site";
import type { Product } from "../types";
import {
  applyTelegramTheme,
  getWebApp,
  haptic,
  isInsideTelegram,
  loadTelegramSdk,
} from "./telegram";
import { submitOrder, type OrderPayload } from "./api";
import "./miniapp.css";

type View = "catalog" | "cart" | "done";

export default function MiniApp() {
  const [view, setView] = useState<View>("catalog");
  const [cat, setCat] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [sheet, setSheet] = useState<Product | null>(null);
  const [sheetQty, setSheetQty] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderNo, setOrderNo] = useState<string | null>(null);

  /* SDK yuklangach qayta render bo'lishi uchun */
  const [sdkReady, setSdkReady] = useState(false);
  useEffect(() => {
    let alive = true;
    void loadTelegramSdk().then(() => {
      if (!alive) return;
      applyTelegramTheme();
      setSdkReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const wa = sdkReady ? getWebApp() : null;
  const inTelegram = sdkReady && isInsideTelegram();

  /* Telegram foydalanuvchisi ismini formaga oldindan to'ldiramiz */
  useEffect(() => {
    const u = wa?.initDataUnsafe?.user;
    if (u) {
      setForm((f) =>
        f.name ? f : { ...f, name: [u.first_name, u.last_name].filter(Boolean).join(" ") },
      );
    }
  }, [wa]);

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .map(([slug, qty]) => {
          const product = products.find((p) => p.slug === slug);
          return product ? { product, qty } : null;
        })
        .filter((x): x is { product: Product; qty: number } => x !== null),
    [cart],
  );

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const deliveryFee = total >= site.delivery.freeFrom || total === 0 ? 0 : site.delivery.tashkentPrice;
  const grand = total + deliveryFee;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const okCat = cat === "all" || p.category === cat;
      const okQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [cat, query]);

  function setQty(slug: string, qty: number) {
    haptic.tap();
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[slug];
      else next[slug] = Math.min(qty, 99);
      return next;
    });
  }

  const canSubmit = form.name.trim().length > 1 && form.phone.trim().length >= 7 && lines.length > 0;

  async function placeOrder() {
    if (!canSubmit || sending) return;
    setSending(true);
    setError(null);

    const payload: OrderPayload = {
      items: lines.map(({ product, qty }) => ({
        slug: product.slug,
        name: product.name,
        qty,
        price: product.price,
      })),
      itemsTotal: total,
      deliveryFee,
      total: grand,
      customer: { ...form },
      initData: wa?.initData ?? "",
    };

    try {
      const res = await submitOrder(payload);
      haptic.success();
      setOrderNo(res.orderNo);
      setCart({});
      setView("done");
    } catch (e) {
      haptic.error();
      setError(e instanceof Error ? e.message : "Buyurtma yuborilmadi");
    } finally {
      setSending(false);
    }
  }

  /* ---- Telegram MainButton: ko'rinishdan kelib chiqib o'zgaradi ---- */
  useEffect(() => {
    const mb = wa?.MainButton;
    if (!mb) return;

    const onClick = () => {
      if (view === "catalog" && count > 0) setView("cart");
      else if (view === "cart") void placeOrder();
      else if (view === "done") wa?.close();
    };

    if (view === "catalog") {
      if (count > 0) {
        mb.setText(`Savat · ${formatPrice(grand)}`);
        mb.show();
        mb.enable();
      } else mb.hide();
    } else if (view === "cart") {
      mb.setText(sending ? "Yuborilmoqda..." : "Buyurtma berish");
      mb.show();
      if (canSubmit && !sending) mb.enable();
      else mb.disable();
    } else {
      mb.setText("Yopish");
      mb.show();
      mb.enable();
    }

    mb.onClick(onClick);
    return () => mb.offClick(onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, count, grand, canSubmit, sending, wa]);

  /* ---- Telegram BackButton ---- */
  useEffect(() => {
    const bb = wa?.BackButton;
    if (!bb) return;
    const onBack = () => {
      if (sheet) setSheet(null);
      else if (view !== "catalog") setView("catalog");
      else wa?.close();
    };
    if (view !== "catalog" || sheet) bb.show();
    else bb.hide();
    bb.onClick(onBack);
    return () => bb.offClick(onBack);
  }, [view, sheet, wa]);

  return (
    <div className="tgapp tg-noscroll pb-28">
      {/* Brauzerda ochilganda — bu Telegram emas, deb ogohlantiramiz */}
      {!inTelegram && (
        <div className="line border-b px-4 py-2 text-center text-xs hint">
          Demo rejimi — Telegram ichida ochilganda tugmalar native bo'ladi
        </div>
      )}

      {view === "catalog" && (
        <CatalogView
          cat={cat}
          setCat={setCat}
          query={query}
          setQuery={setQuery}
          visible={visible}
          cart={cart}
          setQty={setQty}
          openSheet={(p) => {
            haptic.tap();
            setSheetQty(cart[p.slug] || 1);
            setSheet(p);
          }}
        />
      )}

      {view === "cart" && (
        <CartView
          lines={lines}
          total={total}
          deliveryFee={deliveryFee}
          grand={grand}
          setQty={setQty}
          form={form}
          setForm={setForm}
          error={error}
          onBack={() => setView("catalog")}
        />
      )}

      {view === "done" && <DoneView orderNo={orderNo} onClose={() => wa?.close()} inTelegram={inTelegram} />}

      {/* Mahsulot varag'i */}
      {sheet && (
        <ProductSheet
          product={sheet}
          qty={sheetQty}
          setQty={setSheetQty}
          onClose={() => setSheet(null)}
          onAdd={() => {
            setQty(sheet.slug, sheetQty);
            setSheet(null);
          }}
        />
      )}

      {/* Telegram tashqarisida MainButton yo'q — o'zimiznikini ko'rsatamiz */}
      {!inTelegram && view !== "done" && (
        <FallbackBar
          view={view}
          count={count}
          grand={grand}
          canSubmit={canSubmit}
          sending={sending}
          onCart={() => setView("cart")}
          onOrder={placeOrder}
        />
      )}
    </div>
  );
}

/* ------------------------------ Katalog ------------------------------ */

function CatalogView({
  cat, setCat, query, setQuery, visible, cart, setQty, openSheet,
}: {
  cat: string;
  setCat: (c: string) => void;
  query: string;
  setQuery: (q: string) => void;
  visible: Product[];
  cart: Record<string, number>;
  setQty: (slug: string, qty: number) => void;
  openSheet: (p: Product) => void;
}) {
  return (
    <>
      <header className="px-4 pb-2 pt-4">
        <h1 className="text-xl font-bold">{site.name}</h1>
        <p className="hint text-sm">{site.tagline}</p>
      </header>

      <div className="px-4 pb-3">
        <label htmlFor="tg-search" className="sr-only">Mahsulot qidirish</label>
        <div className="card line flex items-center gap-2 rounded-xl border px-3 py-2">
          <Search className="h-4 w-4 shrink-0 opacity-50" aria-hidden="true" />
          <input
            id="tg-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Qidirish..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
      </div>

      {/* Kategoriya chiplari */}
      <div className="tg-noscroll flex gap-2 overflow-x-auto px-4 pb-3">
        {[{ slug: "all", name: "Hammasi" }, ...categories].map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => { haptic.select(); setCat(c.slug); }}
            className={`line shrink-0 rounded-full border px-3.5 py-1.5 text-sm ${
              cat === c.slug ? "chip-on border-transparent font-medium" : "card"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="hint px-4 py-12 text-center text-sm">Hech narsa topilmadi</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4">
          {visible.map((p) => (
            <article key={p.slug} className="card line overflow-hidden rounded-2xl border">
              <button
                type="button"
                onClick={() => openSheet(p)}
                className="block w-full text-left"
                aria-label={`${p.name} — batafsil`}
              >
                <div className="relative aspect-square">
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    width={1024}
                    height={1024}
                    sizes="50vw"
                    className="h-full w-full object-cover"
                  />
                  {p.tag && (
                    <span className="btn absolute left-2 top-2 rounded-md px-1.5 py-0.5 text-[10px]">
                      {p.tag}
                    </span>
                  )}
                  {!p.inStock && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-xs font-medium text-white">
                      Omborda yo'q
                    </span>
                  )}
                </div>
                <div className="p-2.5">
                  <h2 className="line-clamp-2 min-h-9 text-[13px] leading-tight">{p.name}</h2>
                  <div className="mt-1.5 text-sm font-semibold">{formatPrice(p.price)}</div>
                  <div className="hint mt-0.5 flex items-center gap-1 text-[11px]">
                    <Star className="h-3 w-3" aria-hidden="true" />
                    {p.rating} ({p.reviews})
                  </div>
                </div>
              </button>

              <div className="px-2.5 pb-2.5">
                {cart[p.slug] ? (
                  <div className="line flex items-center justify-between rounded-lg border">
                    <button
                      type="button"
                      aria-label={`${p.name} — kamaytirish`}
                      onClick={() => setQty(p.slug, cart[p.slug] - 1)}
                      className="px-3 py-1.5"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="text-sm font-semibold">{cart[p.slug]}</span>
                    <button
                      type="button"
                      aria-label={`${p.name} — oshirish`}
                      onClick={() => setQty(p.slug, cart[p.slug] + 1)}
                      className="px-3 py-1.5"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={!p.inStock}
                    onClick={() => setQty(p.slug, 1)}
                    className="btn w-full rounded-lg py-1.5 text-xs font-semibold disabled:opacity-40"
                  >
                    Savatga
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

/* ------------------------------ Savat ------------------------------ */

function CartView({
  lines, total, deliveryFee, grand, setQty, form, setForm, error, onBack,
}: {
  lines: { product: Product; qty: number }[];
  total: number;
  deliveryFee: number;
  grand: number;
  setQty: (slug: string, qty: number) => void;
  form: { name: string; phone: string; address: string; note: string };
  setForm: (f: typeof form) => void;
  error: string | null;
  onBack: () => void;
}) {
  return (
    <>
      <header className="line flex items-center gap-2 border-b px-3 py-3">
        <button type="button" onClick={onBack} aria-label="Orqaga" className="p-1">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <h1 className="text-base font-semibold">Buyurtma</h1>
      </header>

      {lines.length === 0 ? (
        <p className="hint px-4 py-12 text-center text-sm">Savat bo'sh</p>
      ) : (
        <>
          <ul className="px-4 pt-3">
            {lines.map(({ product, qty }) => (
              <li key={product.slug} className="line flex gap-3 border-b py-3 last:border-b-0">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] leading-tight">{product.name}</div>
                  <div className="mt-1 text-sm font-semibold">
                    {formatPrice(product.price * qty)}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="line flex items-center rounded-lg border">
                      <button
                        type="button"
                        aria-label={`${product.name} — kamaytirish`}
                        onClick={() => setQty(product.slug, qty - 1)}
                        className="px-2.5 py-1"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold">{qty}</span>
                      <button
                        type="button"
                        aria-label={`${product.name} — oshirish`}
                        onClick={() => setQty(product.slug, qty + 1)}
                        className="px-2.5 py-1"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`${product.name} — o'chirish`}
                      onClick={() => setQty(product.slug, 0)}
                      className="hint p-1"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <dl className="card mx-4 mt-4 space-y-1.5 rounded-xl p-3 text-sm">
            <div className="flex justify-between">
              <dt className="hint">Mahsulotlar</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="hint">Yetkazib berish</dt>
              <dd>{deliveryFee === 0 ? "Bepul" : formatPrice(deliveryFee)}</dd>
            </div>
            <div className="line flex justify-between border-t pt-1.5 font-bold">
              <dt>Jami</dt>
              <dd>{formatPrice(grand)}</dd>
            </div>
          </dl>

          <div className="space-y-3 px-4 pt-4">
            <Field id="f-name" label="Ismingiz" required value={form.name}
              onChange={(v) => setForm({ ...form, name: v })} autoComplete="name" />
            <Field id="f-phone" label="Telefon" required type="tel" value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })} autoComplete="tel"
              placeholder="+998 90 123 45 67" />
            <Field id="f-addr" label="Manzil" value={form.address}
              onChange={(v) => setForm({ ...form, address: v })} />
            <Field id="f-note" label="Izoh" value={form.note}
              onChange={(v) => setForm({ ...form, note: v })} />
          </div>

          {error && (
            <p role="alert" className="mx-4 mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}
        </>
      )}
    </>
  );
}

function Field({
  id, label, value, onChange, required, type = "text", placeholder, autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="hint block text-xs">
        {label}
        {required && " *"}
      </label>
      <input
        id={id}
        type={type}
        inputMode={type === "tel" ? "tel" : undefined}
        value={value}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="card line mt-1 w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-current"
      />
    </div>
  );
}

/* ------------------------------ Tasdiq ------------------------------ */

function DoneView({
  orderNo, onClose, inTelegram,
}: {
  orderNo: string | null;
  onClose: () => void;
  inTelegram: boolean;
}) {
  return (
    <div className="tg-fade flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="btn flex h-16 w-16 items-center justify-center rounded-full">
        <Check className="h-8 w-8" aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-xl font-bold">Buyurtma qabul qilindi</h1>
      {orderNo && <p className="hint mt-1 text-sm">Raqami: {orderNo}</p>}
      <p className="hint mt-3 max-w-xs text-sm">
        Operator tez orada siz bilan bog'lanadi va buyurtmani tasdiqlaydi.
      </p>
      {!inTelegram && (
        <button type="button" onClick={onClose} className="btn mt-6 rounded-xl px-6 py-3 text-sm font-semibold">
          Yopish
        </button>
      )}
    </div>
  );
}

/* --------- Brauzerdagi demo uchun pastki panel (MainButton o'rnida) --------- */

function FallbackBar({
  view, count, grand, canSubmit, sending, onCart, onOrder,
}: {
  view: View;
  count: number;
  grand: number;
  canSubmit: boolean;
  sending: boolean;
  onCart: () => void;
  onOrder: () => void;
}) {
  if (view === "catalog" && count === 0) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 p-3">
      {view === "catalog" ? (
        <button type="button" onClick={onCart}
          className="btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold shadow-lg">
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          Savat · {formatPrice(grand)}
        </button>
      ) : (
        <button type="button" onClick={onOrder} disabled={!canSubmit || sending}
          className="btn w-full rounded-xl py-3.5 text-sm font-semibold shadow-lg disabled:opacity-40">
          {sending ? "Yuborilmoqda..." : "Buyurtma berish"}
        </button>
      )}
    </div>
  );
}

/* ------------------------- Mahsulot varag'i ------------------------- */

function ProductSheet({
  product, qty, setQty, onClose, onAdd,
}: {
  product: Product;
  qty: number;
  setQty: (q: number) => void;
  onClose: () => void;
  onAdd: () => void;
}) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50">
      <div className="tg-fade absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="tg-sheet tgapp tg-noscroll absolute inset-x-0 bottom-0 max-h-[88%] overflow-y-auto rounded-t-3xl"
      >
        <div className="sticky top-0 flex justify-end p-2" style={{ background: "var(--bg)" }}>
          <button type="button" onClick={onClose} aria-label="Yopish" className="p-2">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <img
          src={product.image}
          alt={product.alt}
          width={1024}
          height={1024}
          className="mx-4 aspect-square w-[calc(100%-2rem)] rounded-2xl object-cover"
        />

        <div className="px-4 pb-6 pt-4">
          <h2 className="text-lg font-bold">{product.name}</h2>
          <div className="hint mt-1 flex items-center gap-1 text-xs">
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            {product.rating} · {product.reviews} ta sharh ·{" "}
            {product.inStock ? "omborda bor" : "omborda yo'q"}
          </div>

          <div className="mt-3 flex items-end gap-2">
            <span className="text-xl font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="hint pb-0.5 text-sm line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="hint mt-3 text-sm leading-relaxed">{product.description}</p>

          {product.specs.length > 0 && (
            <dl className="card mt-4 divide-y rounded-xl text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="line flex gap-3 border-b px-3 py-2 last:border-b-0">
                  <dt className="hint w-32 shrink-0">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-5 flex items-center gap-3">
            <div className="line flex items-center rounded-xl border">
              <button type="button" aria-label="Kamaytirish"
                onClick={() => setQty(Math.max(1, qty - 1))} className="px-3.5 py-2.5">
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="w-8 text-center text-sm font-semibold">{qty}</span>
              <button type="button" aria-label="Oshirish"
                onClick={() => setQty(Math.min(99, qty + 1))} className="px-3.5 py-2.5">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={onAdd}
              className="btn flex-1 rounded-xl py-3 text-sm font-semibold disabled:opacity-40"
            >
              Savatga qo'shish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
