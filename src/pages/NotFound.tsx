import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";

/** TUZATISH: original 404 sahifa ingliz tilida edi ("Page not found", "Go home") */
export default function NotFound() {
  return (
    <>
      <Seo title="Sahifa topilmadi" noIndex />
      <div className="py-16 text-center">
        <p className="font-serif text-6xl font-bold text-primary">404</p>
        <h1 className="mt-4 font-serif text-2xl font-bold">Sahifa topilmadi</h1>
        <p className="mt-2 text-muted-foreground">
          Siz izlagan sahifa mavjud emas yoki boshqa manzilga ko'chirilgan.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-maroon"
          >
            Bosh sahifaga qaytish
          </Link>
          <Link
            to="/katalog"
            className="rounded-full border border-border px-6 py-3 font-semibold hover:bg-muted"
          >
            Katalog
          </Link>
        </div>
      </div>
    </>
  );
}
