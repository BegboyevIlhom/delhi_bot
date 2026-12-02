import { Link } from "react-router-dom";
import { Flower2, Gift, ShieldCheck, Truck } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { categories } from "../data/catalog";
import { site } from "../config/site";

export default function About() {
  return (
    <>
      <Seo
        title="Biz haqimizda"
        description={`${site.name} — Hindistondan asl mahsulotlarni O'zbekistonga olib keluvchi onlayn do'kon.`}
      />
      <PageHeader
        title="Biz haqimizda"
        lead={`${site.name} — Hindistondan asl mahsulotlarni O'zbekistonga olib keluvchi onlayn do'kon.`}
        crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Biz haqimizda" }]}
      />

      <section className="rounded-2xl border border-border bg-card p-6 leading-relaxed">
        <p>
          Biz Hindistonning an'anaviy mahsulotlarini — ipak sarilar, ayurveda
          vositalari, Himalaya va Biotique kosmetikasi, Nag Champa tutatqilari,
          masala choy va qo'lda yasalgan taqinchoqlarni — bevosita yetkazib
          beruvchilardan olib kelamiz va O'zbekiston bo'ylab yetkazib beramiz.
        </p>
        <p className="mt-4">
          Har bir mahsulot qadog'i, brend belgilari va seriya raqamlari bilan
          yetib keladi, shuning uchun asl ekanini o'zingiz tekshirib
          ko'rishingiz mumkin. Savol tug'ilsa, buyurtma berishdan oldin ham,
          keyin ham{" "}
          <Link to="/kontaktlar" className="text-primary hover:underline">
            bog'lanishingiz
          </Link>{" "}
          mumkin.
        </p>
        {/* ⚠️ TO'LDIRISH: kompaniya tarixi, jamoa, tajriba yillari —
            haqiqiy ma'lumotlarni shu yerga qo'shing. */}
      </section>

      <section aria-labelledby="why-h">
        <h2 id="why-h" className="mb-4 font-serif text-2xl font-bold">
          Nega bizni tanlashadi
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, t: "Asl mahsulot", s: "Rasmiy yetkazib beruvchilardan, kafolat bilan." },
            { icon: Truck, t: "Tez yetkazish", s: "Toshkentga 1–2 kun, viloyatlarga 2–5 kun." },
            { icon: Gift, t: "Sovg'a qadoqlash", s: "Bayram qadog'i — qo'shimcha to'lovsiz." },
            { icon: Flower2, t: "Keng assortiment", s: `${categories.length} kategoriya bo'yicha mahsulotlar.` },
          ].map(({ icon: Icon, t, s }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-5">
              <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-maroon p-6 text-maroon-foreground sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-gold">
          Savolingiz bormi?
        </h2>
        <p className="mt-2 text-maroon-foreground/85">
          Qo'ng'iroq qiling yoki Telegram orqali yozing — tezda javob beramiz.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={site.contacts.phoneHref}
            className="rounded-full bg-gold px-6 py-3 font-semibold text-gold-foreground hover:scale-105"
          >
            {site.contacts.phone}
          </a>
          <Link
            to="/kontaktlar"
            className="rounded-full border border-gold/60 px-6 py-3 font-semibold text-gold hover:bg-maroon/60"
          >
            Barcha kontaktlar
          </Link>
        </div>
      </section>
    </>
  );
}
