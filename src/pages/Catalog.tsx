import { Link, useParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { ProductCard } from "../components/ProductCard";
import {
  categories,
  categoryBySlug,
  products,
  productsByCategory,
} from "../data/catalog";
import NotFound from "./NotFound";

/** /katalog — barcha kategoriyalar + barcha mahsulotlar */
export default function Catalog() {
  return (
    <>
      <Seo
        title="Katalog"
        description="Delhi Shop katalogi: Hindiston kiyimlari, kosmetika, ayurveda, choy, tutatqilar, taqinchoqlar va sovg'a to'plamlari."
      />
      <PageHeader
        title="Katalog"
        lead="Hindistondan keltirilgan mahsulotlarning to'liq ro'yxati."
        crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Katalog" }]}
      />

      <section aria-labelledby="cat-list-h">
        <h2 id="cat-list-h" className="mb-4 font-serif text-2xl font-bold">
          Kategoriyalar
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {categories.map(({ slug, name, icon: Icon }) => {
            const count = productsByCategory(slug).length;
            return (
              <Link
                key={slug}
                to={`/katalog/${slug}`}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-sm transition-shadow hover:shadow-md"
              >
                <Icon className="h-7 w-7 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block">{name}</span>
                  <span className="text-xs text-muted-foreground">
                    {count} ta mahsulot
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="all-h">
        <h2 id="all-h" className="mb-4 font-serif text-2xl font-bold">
          Barcha mahsulotlar{" "}
          <span className="text-base font-normal text-muted-foreground">
            ({products.length})
          </span>
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}

/** /katalog/:slug — bitta kategoriya */
export function CategoryPage() {
  const { slug = "" } = useParams();
  const category = categoryBySlug.get(slug as never);

  if (!category) return <NotFound />;

  const list = productsByCategory(slug);

  return (
    <>
      <Seo title={category.name} description={category.blurb} />
      <PageHeader
        title={category.name}
        lead={category.blurb}
        crumbs={[
          { label: "Bosh sahifa", to: "/" },
          { label: "Katalog", to: "/katalog" },
          { label: category.name },
        ]}
      />

      {list.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <p className="text-muted-foreground">
            Bu kategoriyada hozircha mahsulot yo'q. Tez orada to'ldiriladi.
          </p>
          <Link
            to="/katalog"
            className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-maroon"
          >
            Butun katalogni ko'rish
          </Link>
        </div>
      )}
    </>
  );
}
