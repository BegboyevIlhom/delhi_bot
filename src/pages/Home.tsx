import { Link } from "react-router-dom";
import {
  ArrowRight,
  Flower2,
  Gift,
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Seo } from "../components/Seo";
import { ProductCard } from "../components/ProductCard";
import { categories, popularProducts } from "../data/catalog";
import { site } from "../config/site";

const features = [
  { icon: Truck, t: "Tez yetkazib berish", s: "butun O'zbekiston bo'ylab" },
  { icon: ShieldCheck, t: "Asl mahsulot", s: "kafolati" },
  { icon: Flower2, t: "Hindistondan", s: "haqiqiy mahsulotlar" },
  { icon: Gift, t: "Sovg'a", s: "qadoqlash" },
  { icon: Headphones, t: "Qo'llab-quvvatlash", s: "haftada 7 kun" },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.contacts.phone,
    email: site.contacts.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contacts.address,
      addressCountry: "UZ",
    },
    openingHours: site.contacts.workHours,
    currenciesAccepted: "UZS",
  };

  return (
    <>
      <Seo title={site.name} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-maroon">
        <img
          src="/img/hero.jpg"
          alt="Toj Mahal fonida sari kiygan ayol"
          width={1792}
          height={1008}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-maroon via-maroon/70 to-transparent"
          aria-hidden="true"
        />
        <div className="relative max-w-xl p-8 sm:p-12">
          {/* TUZATISH: H1 faqat "Delhi Shop" edi — kalit so'zlar qo'shildi */}
          <h1 className="font-serif text-4xl font-bold text-gold sm:text-6xl">
            Hindiston mahsulotlari do'koni
          </h1>
          <p className="mt-3 font-serif text-xl text-maroon-foreground sm:text-2xl">
            {site.tagline} — O'zbekiston bo'ylab yetkazib berish
          </p>
          <p className="mt-3 text-gold">
            Kiyim · Kosmetika · Ayurveda · Choy · Tutatqilar
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/katalog"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-gold-foreground transition-transform hover:scale-105"
            >
              Katalogga o'tish <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={site.contacts.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 font-semibold text-gold hover:bg-maroon/60"
            >
              {site.contacts.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Afzalliklar */}
      <section
        aria-label="Bizning afzalliklarimiz"
        className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-3 lg:grid-cols-5"
      >
        {features.map(({ icon: Icon, t, s }) => (
          <div key={t} className="flex items-center gap-3 text-sm">
            <Icon className="h-8 w-8 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <div className="min-w-0">
              <div>{t}</div>
              <div className="text-muted-foreground">{s}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Kategoriyalar — mobil uchun ham ko'rinadi (yon panel faqat lg'da) */}
      <section aria-labelledby="cats-h" className="lg:hidden">
        <h2 id="cats-h" className="mb-4 font-serif text-2xl font-bold">
          Kategoriyalar
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map(({ slug, name, icon: Icon }) => (
            <Link
              key={slug}
              to={`/katalog/${slug}`}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center text-xs transition-shadow hover:shadow-md"
            >
              <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} aria-hidden="true" />
              {name}
            </Link>
          ))}
        </div>
      </section>

      {/* Ommabop mahsulotlar */}
      <section id="popular" aria-labelledby="popular-h">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 id="popular-h" className="font-serif text-2xl font-bold sm:text-3xl">
            Ommabop mahsulotlar
          </h2>
          {/* TUZATISH: bu havola `#` edi — hech qayerga olib bormasdi */}
          <Link
            to="/katalog"
            className="flex shrink-0 items-center gap-1 text-sm text-primary hover:underline"
          >
            Barchasini ko'rish <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {popularProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
