import { Link, useSearchParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { ProductCard } from "../components/ProductCard";
import { searchProducts } from "../data/catalog";

/** TUZATISH: qidiruv maydoni form emas edi va natija sahifasi yo'q edi */
export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") ?? "";
  const results = searchProducts(q);

  return (
    <>
      <Seo title={q ? `"${q}" bo'yicha qidiruv` : "Qidiruv"} noIndex />
      <PageHeader
        title="Qidiruv natijalari"
        lead={q ? `"${q}" bo'yicha ${results.length} ta mahsulot topildi.` : undefined}
        crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Qidiruv" }]}
      />

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <p className="text-muted-foreground">
            {q
              ? "Hech narsa topilmadi. Boshqa so'z bilan urinib ko'ring."
              : "Qidirish uchun yuqoridagi maydonga so'z kiriting."}
          </p>
          <Link
            to="/katalog"
            className="mt-4 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-maroon"
          >
            Butun katalogni ko'rish
          </Link>
        </div>
      )}
    </>
  );
}
