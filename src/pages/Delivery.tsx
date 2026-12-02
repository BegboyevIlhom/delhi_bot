import { Banknote, CreditCard, PackageCheck, RotateCcw, Truck } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { formatPrice, site } from "../config/site";

/** TUZATISH: "Yetkazib berish va to'lov" menyusi bor edi, sahifasi yo'q edi */
export default function Delivery() {
  const { delivery, contacts } = site;

  const faq = [
    {
      q: "Buyurtmani qanday berish mumkin?",
      a: "Mahsulotni savatga qo'shib, savat sahifasida ism, telefon va manzilni kiriting. Keyin buyurtmani Telegram orqali yuborasiz yoki bizga qo'ng'iroq qilasiz. Operator tasdiqlash uchun bog'lanadi.",
    },
    {
      q: "Yetkazib berish qancha vaqt oladi?",
      a: `Toshkent shahri bo'ylab ${delivery.tashkentTime}, viloyatlarga ${delivery.regionsTime}.`,
    },
    {
      q: "Mahsulotni qaytarib berish mumkinmi?",
      a: `Ha. Mahsulot ishlatilmagan va qadog'i buzilmagan bo'lsa, ${delivery.returnDays} kun ichida qaytarish yoki almashtirish mumkin.`,
    },
    {
      q: "Mahsulotlar asl ekaniga qanday ishonch bo'ladi?",
      a: "Barcha mahsulotlar Hindistondagi rasmiy yetkazib beruvchilardan keltiriladi. Qadoqdagi brend belgilari va seriya raqamlarini tekshirib ko'rishingiz mumkin.",
    },
  ];

  return (
    <>
      <Seo
        title="Yetkazib berish va to'lov"
        description={`Yetkazib berish narxlari va muddatlari, to'lov usullari va ${delivery.returnDays} kunlik qaytarish shartlari.`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageHeader
        title="Yetkazib berish va to'lov"
        lead="Buyurtma berishdan oldin bilish kerak bo'lgan hamma narsa."
        crumbs={[
          { label: "Bosh sahifa", to: "/" },
          { label: "Yetkazib berish va to'lov" },
        ]}
      />

      <section aria-labelledby="dlv-h">
        <h2 id="dlv-h" className="mb-4 font-serif text-2xl font-bold">
          Yetkazib berish
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Truck,
              title: "Toshkent shahri",
              price: formatPrice(delivery.tashkentPrice),
              note: delivery.tashkentTime,
            },
            {
              icon: Truck,
              title: "Viloyatlar",
              price: formatPrice(delivery.regionsPrice),
              note: delivery.regionsTime,
            },
            {
              icon: PackageCheck,
              title: "Bepul yetkazish",
              price: `${formatPrice(delivery.freeFrom)} dan`,
              note: "buyurtma summasi yuqori bo'lsa",
            },
          ].map(({ icon: Icon, title, price, note }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5">
              <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-lg font-bold">{price}</p>
              <p className="text-sm text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="pay-h">
        <h2 id="pay-h" className="mb-4 font-serif text-2xl font-bold">
          To'lov usullari
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5">
            <Banknote className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-3 font-semibold">Naqd pul</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Kuryerga mahsulotni qabul qilgandan keyin to'lanadi.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <CreditCard className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-3 font-semibold">Karta va onlayn to'lov</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Payme, Click, Uzum Bank yoki plastik karta orqali.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ret-h">
        <h2 id="ret-h" className="mb-4 font-serif text-2xl font-bold">
          Qaytarish
        </h2>
        <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
          <RotateCcw className="h-8 w-8 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-sm leading-relaxed">
            Mahsulot ishlatilmagan va qadog'i buzilmagan bo'lsa,{" "}
            <strong>{delivery.returnDays} kun ichida</strong> qaytarish yoki
            almashtirish mumkin. Kosmetika va oziq-ovqat mahsulotlari qadog'i
            ochilgandan keyin qaytarilmaydi. Qaytarish uchun{" "}
            <a href={contacts.phoneHref} className="text-primary hover:underline">
              {contacts.phone}
            </a>{" "}
            raqamiga qo'ng'iroq qiling.
          </p>
        </div>
      </section>

      <section aria-labelledby="faq-h">
        <h2 id="faq-h" className="mb-4 font-serif text-2xl font-bold">
          Ko'p beriladigan savollar
        </h2>
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {faq.map((f) => (
            <details key={f.q} className="group">
              <summary className="cursor-pointer px-5 py-4 font-medium hover:bg-muted">
                {f.q}
              </summary>
              <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
