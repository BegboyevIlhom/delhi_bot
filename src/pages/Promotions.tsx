import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/catalog";
import { formatPrice, site } from "../config/site";

/** TUZATISH: "Aksiyalar" menyusi bor edi, sahifasi yo'q edi */
export default function Promotions() {
  const discounted = products.filter((p) => p.oldPrice);

  return (
    <>
      <Seo
        title="Aksiyalar"
        description="Delhi Shop'dagi chegirmalar va joriy aksiyalar."
      />
      <PageHeader
        title="Aksiyalar"
        lead="Joriy chegirmalar va maxsus takliflar."
        crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Aksiyalar" }]}
      />

      <section className="rounded-2xl bg-maroon p-6 text-maroon-foreground sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-gold">
          Bepul yetkazib berish
        </h2>
        <p className="mt-2 max-w-2xl text-maroon-foreground/85">
          {formatPrice(site.delivery.freeFrom)} va undan yuqori buyurtmalar
          uchun yetkazib berish bepul — O'zbekiston bo'ylab.
        </p>
        <Link
          to="/katalog"
          className="mt-5 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-gold-foreground transition-transform hover:scale-105"
        >
          Katalogga o'tish
        </Link>
      </section>

      <section aria-labelledby="disc-h">
        <h2 id="disc-h" className="mb-4 font-serif text-2xl font-bold">
          Chegirmadagi mahsulotlar{" "}
          <span className="text-base font-normal text-muted-foreground">
            ({discounted.length})
          </span>
        </h2>

        {discounted.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {discounted.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
            Hozircha chegirmadagi mahsulot yo'q. Tez orada yangi aksiyalar
            bo'ladi.
          </div>
        )}
      </section>
    </>
  );
}
