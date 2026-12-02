import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Heart, Minus, Plus, Send, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { Seo } from "../components/Seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ProductCard } from "../components/ProductCard";
import { categoryBySlug, productBySlug, productsByCategory } from "../data/catalog";
import { useShop } from "../context/ShopContext";
import { formatPrice, site } from "../config/site";
import NotFound from "./NotFound";

/** TUZATISH: original saytda mahsulot sahifasi umuman yo'q edi */
export default function ProductPage() {
  const { slug = "" } = useParams();
  const product = productBySlug.get(slug);
  const { addToCart, toggleFavorite, isFavorite } = useShop();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <NotFound />;

  const category = categoryBySlug.get(product.category);
  const fav = isFavorite(product.slug);
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;
  const related = productsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${site.url}${product.image}`,
    category: category?.name,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "UZS",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  function handleAdd() {
    addToCart(product!.slug, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <>
      <Seo title={product.name} description={product.description} jsonLd={jsonLd} />

      <Breadcrumbs
        items={[
          { label: "Bosh sahifa", to: "/" },
          { label: "Katalog", to: "/katalog" },
          ...(category ? [{ label: category.name, to: `/katalog/${category.slug}` }] : []),
          { label: product.name },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative h-fit self-start overflow-hidden rounded-2xl border border-border bg-card">
          <img
            src={product.image}
            alt={product.alt}
            width={1024}
            height={1024}
            fetchPriority="high"
            decoding="async"
            className="aspect-square w-full object-cover"
          />
          {discount > 0 && (
            <span className="absolute left-4 top-4 rounded-md bg-destructive px-2.5 py-1 text-sm font-semibold text-white">
              −{discount}%
            </span>
          )}
        </div>

        <div>
          <h1 className="font-serif text-2xl font-bold sm:text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
              {product.rating}
              <span className="sr-only">5 balldan</span>
            </span>
            <span className="text-muted-foreground">{product.reviews} ta sharh</span>
            <span
              className={product.inStock ? "text-primary" : "text-destructive"}
            >
              {product.inStock ? "Omborda bor" : "Omborda yo'q"}
            </span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <div className="font-serif text-3xl font-bold">
              {formatPrice(product.price)}
            </div>
            {product.oldPrice && (
              <div className="pb-1 text-muted-foreground line-through">
                {formatPrice(product.oldPrice)}
              </div>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Miqdor + savatga */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-border">
              <button
                type="button"
                aria-label="Miqdorni kamaytirish"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="rounded-l-full px-3 py-2.5 hover:bg-muted"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span aria-live="polite" className="w-10 text-center text-sm font-semibold">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Miqdorni oshirish"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="rounded-r-full px-3 py-2.5 hover:bg-muted"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-maroon disabled:cursor-not-allowed disabled:opacity-40"
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" aria-hidden="true" /> Savatga qo'shildi
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5" aria-hidden="true" /> Savatga qo'shish
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(product.slug)}
              aria-pressed={fav}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm hover:bg-muted"
            >
              <Heart className={`h-5 w-5 ${fav ? "fill-primary text-primary" : ""}`} aria-hidden="true" />
              {fav ? "Sevimlilarda" : "Sevimlilarga"}
            </button>
          </div>

          {/* Tezkor buyurtma — O'zbekiston bozori uchun muhim */}
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a
              href={site.contacts.phoneHref}
              className="rounded-full border border-border px-4 py-2.5 hover:bg-muted"
            >
              Telefon orqali buyurtma: {site.contacts.phone}
            </a>
            {site.social.telegram && (
              <a
                href={site.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2.5 hover:bg-muted"
              >
                <Send className="h-4 w-4" aria-hidden="true" /> Telegram orqali
              </a>
            )}
          </div>

          <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
            <li className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" aria-hidden="true" />
              Toshkentga {site.delivery.tashkentTime}, viloyatlarga{" "}
              {site.delivery.regionsTime}
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Asl mahsulot kafolati · {site.delivery.returnDays} kun ichida qaytarish
            </li>
          </ul>

          {product.specs.length > 0 && (
            <section className="mt-6">
              <h2 className="font-serif text-lg font-semibold">Xususiyatlari</h2>
              <dl className="mt-3 divide-y divide-border rounded-xl border border-border bg-card text-sm">
                {product.specs.map((s) => (
                  <div key={s.label} className="flex gap-4 px-4 py-2.5">
                    <dt className="w-40 shrink-0 text-muted-foreground">{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="rel-h" className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 id="rel-h" className="font-serif text-2xl font-bold">
              O'xshash mahsulotlar
            </h2>
            {category && (
              <Link
                to={`/katalog/${category.slug}`}
                className="text-sm text-primary hover:underline"
              >
                {category.name}
              </Link>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
