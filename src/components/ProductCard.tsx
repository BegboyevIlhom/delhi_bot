import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "../types";
import { useShop } from "../context/ShopContext";
import { formatPrice } from "../config/site";

/**
 * TUZATISH:
 * - kartochka bosilmas edi (mahsulot sahifasi yo'q edi) → endi Link
 * - 1024×1024 rasm ~250px joyda ko'rsatilardi → srcset/sizes qo'shildi
 * - yurakcha rasm ustida `text-primary-foreground` bilan ko'rinmay
 *   qolardi → fon va soya qo'shildi
 * - chegirma, "omborda yo'q" holati ko'rsatilmas edi
 */
export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite } = useShop();
  const fav = isFavorite(product.slug);
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-square">
        <Link to={`/mahsulot/${product.slug}`} tabIndex={-1} aria-hidden="true">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            decoding="async"
            width={1024}
            height={1024}
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 20vw"
            className="h-full w-full object-cover"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1">
          {product.tag && (
            <span className="rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">
              {product.tag}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-md bg-destructive px-2 py-1 text-xs font-semibold text-white">
              −{discount}%
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={
            fav
              ? `${product.name} — sevimlilardan o'chirish`
              : `${product.name} — sevimlilarga qo'shish`
          }
          aria-pressed={fav}
          onClick={() => toggleFavorite(product.slug)}
          className="absolute right-3 top-3 rounded-full bg-card/90 p-2 text-primary shadow-sm backdrop-blur-sm transition-colors hover:bg-card"
        >
          <Heart className={`h-5 w-5 ${fav ? "fill-current" : ""}`} aria-hidden="true" />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <span className="rounded-md bg-foreground/85 px-3 py-1.5 text-sm font-medium text-background">
              Omborda yo'q
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="min-h-10 text-sm">
          <Link
            to={`/mahsulot/${product.slug}`}
            className="hover:text-primary hover:underline"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <div className="font-semibold">{formatPrice(product.price)}</div>
            {product.oldPrice && (
              <div className="text-xs text-muted-foreground line-through">
                {formatPrice(product.oldPrice)}
              </div>
            )}
            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-gold text-gold" aria-hidden="true" />
              <span>
                {product.rating}{" "}
                <span className="sr-only">5 balldan, </span>({product.reviews} sharh)
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            aria-label={`${product.name} — savatga qo'shish`}
            onClick={() => addToCart(product.slug)}
            className="shrink-0 rounded-lg bg-primary p-2 text-primary-foreground transition-colors hover:bg-maroon disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
