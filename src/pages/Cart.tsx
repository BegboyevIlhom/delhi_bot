import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Send, Trash2 } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { useShop } from "../context/ShopContext";
import { formatPrice, site } from "../config/site";

/**
 * TUZATISH: savat sahifasi yo'q edi — mahsulot savatga "qo'shilgani"
 * faqat hisoblagichda ko'rinardi.
 *
 * Diqqat: saytda backend yo'q, shuning uchun buyurtma Telegram yoki
 * telefon orqali yuboriladi. Haqiqiy to'lov/CRM kerak bo'lsa, shu
 * yerga API chaqiruvi qo'shiladi.
 */
export default function Cart() {
  const { cartItems, cartTotal, setQty, removeFromCart, clearCart } = useShop();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState(false);

  const deliveryFee =
    cartTotal >= site.delivery.freeFrom ? 0 : site.delivery.tashkentPrice;
  const grandTotal = cartTotal + deliveryFee;

  function buildMessage() {
    const lines = [
      `Yangi buyurtma — ${site.name}`,
      "",
      ...cartItems.map(
        ({ product, qty }) =>
          `• ${product.name} × ${qty} = ${formatPrice(product.price * qty)}`,
      ),
      "",
      `Mahsulotlar: ${formatPrice(cartTotal)}`,
      `Yetkazib berish: ${deliveryFee === 0 ? "bepul" : formatPrice(deliveryFee)}`,
      `Jami: ${formatPrice(grandTotal)}`,
      "",
      `Ism: ${name || "—"}`,
      `Telefon: ${phone || "—"}`,
      `Manzil: ${address || "—"}`,
    ];
    return lines.join("\n");
  }

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const telegramHref = site.social.telegram
    ? `${site.social.telegram}?text=${encodeURIComponent(buildMessage())}`
    : "";

  if (cartItems.length === 0) {
    return (
      <>
        <Seo title="Savat" noIndex />
        <PageHeader
          title="Savat"
          crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Savat" }]}
        />
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <p className="text-muted-foreground">Savat hozircha bo'sh.</p>
          <Link
            to="/katalog"
            className="mt-4 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-maroon"
          >
            Katalogga o'tish
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo title="Savat" noIndex />
      <PageHeader
        title="Savat"
        crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Savat" }]}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Mahsulotlar */}
        <ul className="space-y-3">
          {cartItems.map(({ product, qty }) => (
            <li
              key={product.slug}
              className="flex gap-4 rounded-2xl border border-border bg-card p-3"
            >
              <Link to={`/mahsulot/${product.slug}`} className="shrink-0">
                <img
                  src={product.image}
                  alt={product.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-24 w-24 rounded-xl object-cover"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <h2 className="text-sm">
                  <Link
                    to={`/mahsulot/${product.slug}`}
                    className="hover:text-primary hover:underline"
                  >
                    {product.name}
                  </Link>
                </h2>
                <div className="mt-1 text-sm font-semibold">
                  {formatPrice(product.price)}
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center rounded-full border border-border">
                    <button
                      type="button"
                      aria-label={`${product.name} miqdorini kamaytirish`}
                      onClick={() => setQty(product.slug, qty - 1)}
                      className="rounded-l-full px-2.5 py-1.5 hover:bg-muted"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold">{qty}</span>
                    <button
                      type="button"
                      aria-label={`${product.name} miqdorini oshirish`}
                      onClick={() => setQty(product.slug, qty + 1)}
                      className="rounded-r-full px-2.5 py-1.5 hover:bg-muted"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.slug)}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    O'chirish
                  </button>
                </div>
              </div>

              <div className="shrink-0 text-right text-sm font-semibold">
                {formatPrice(product.price * qty)}
              </div>
            </li>
          ))}

          <li>
            <button
              type="button"
              onClick={clearCart}
              className="text-sm text-muted-foreground hover:text-destructive"
            >
              Savatni bo'shatish
            </button>
          </li>
        </ul>

        {/* Buyurtma */}
        <aside className="h-fit rounded-2xl border border-border bg-card p-5">
          <h2 className="font-serif text-xl font-bold">Buyurtma</h2>

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Mahsulotlar</dt>
              <dd>{formatPrice(cartTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Yetkazib berish</dt>
              <dd>{deliveryFee === 0 ? "Bepul" : formatPrice(deliveryFee)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-bold">
              <dt>Jami</dt>
              <dd>{formatPrice(grandTotal)}</dd>
            </div>
          </dl>

          {deliveryFee > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              {formatPrice(site.delivery.freeFrom - cartTotal)} qo'shsangiz,
              yetkazib berish bepul bo'ladi.
            </p>
          )}

          <form className="mt-5 space-y-3" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="ord-name" className="block text-sm font-medium">
                Ismingiz
              </label>
              <input
                id="ord-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="ord-phone" className="block text-sm font-medium">
                Telefon
              </label>
              <input
                id="ord-phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                autoComplete="tel"
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="ord-addr" className="block text-sm font-medium">
                Manzil
              </label>
              <textarea
                id="ord-addr"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
          </form>

          <div className="mt-4 space-y-2">
            {telegramHref && (
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-maroon"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Telegram orqali yuborish
              </a>
            )}
            <a
              href={site.contacts.phoneHref}
              className="flex w-full items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-muted"
            >
              {site.contacts.phone}
            </a>
            <button
              type="button"
              onClick={copyOrder}
              aria-live="polite"
              className="w-full rounded-full border border-border px-5 py-2.5 text-sm hover:bg-muted"
            >
              {copied ? "Nusxalandi ✓" : "Buyurtma matnini nusxalash"}
            </button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Buyurtmani tasdiqlash uchun operator siz bilan bog'lanadi.
          </p>
        </aside>
      </div>
    </>
  );
}
