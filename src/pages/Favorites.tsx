import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { ProductCard } from "../components/ProductCard";
import { useShop } from "../context/ShopContext";
import { productBySlug } from "../data/catalog";

export default function Favorites() {
  const { favorites } = useShop();
  const list = favorites
    .map((slug) => productBySlug.get(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <Seo title="Sevimlilar" noIndex />
      <PageHeader
        title="Sevimlilar"
        crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Sevimlilar" }]}
      />
      {list.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <p className="text-muted-foreground">
            Sevimlilar ro'yxati bo'sh. Mahsulot kartochkasidagi yurakchani
            bosib, shu yerga qo'shib qo'yishingiz mumkin.
          </p>
          <Link
            to="/katalog"
            className="mt-4 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-maroon"
          >
            Katalogga o'tish
          </Link>
        </div>
      )}
    </>
  );
}
