import { useState } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/PageHeader";
import { site } from "../config/site";

/** TUZATISH: "Kontaktlar" menyusi bor edi, lekin sahifasi va hech qanday
 *  kontakt ma'lumoti yo'q edi — butun saytda telefon ham yo'q edi. */
export default function Contacts() {
  const { contacts, social } = site;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const messageHref = social.telegram
    ? `${social.telegram}?text=${encodeURIComponent(
        `Ism: ${form.name || "—"}\nTelefon: ${form.phone || "—"}\n\n${form.message}`,
      )}`
    : "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    url: `${site.url}/kontaktlar`,
    telephone: contacts.phone,
    email: contacts.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contacts.address,
      addressCountry: "UZ",
    },
    openingHours: contacts.workHours,
  };

  return (
    <>
      <Seo
        title="Kontaktlar"
        description={`${site.name} bilan bog'lanish: telefon, Telegram, manzil va ish vaqti.`}
        jsonLd={jsonLd}
      />
      <PageHeader
        title="Kontaktlar"
        lead="Savollaringiz bo'lsa — qo'ng'iroq qiling yoki Telegram orqali yozing."
        crumbs={[{ label: "Bosh sahifa", to: "/" }, { label: "Kontaktlar" }]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <a
            href={contacts.phoneHref}
            className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
          >
            <Phone className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <span className="block text-sm text-muted-foreground">Telefon</span>
              <span className="block text-lg font-semibold">{contacts.phone}</span>
            </span>
          </a>

          <a
            href={`mailto:${contacts.email}`}
            className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
          >
            <Mail className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <span className="block text-sm text-muted-foreground">E-pochta</span>
              <span className="block text-lg font-semibold">{contacts.email}</span>
            </span>
          </a>

          <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
            <MapPin className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <div className="text-sm text-muted-foreground">Manzil</div>
              <div className="text-lg font-semibold">{contacts.address}</div>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
            <Clock className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <div className="text-sm text-muted-foreground">Ish vaqti</div>
              <div className="text-lg font-semibold">{contacts.workHours}</div>
            </div>
          </div>

          {(social.telegram || social.instagram) && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="text-sm text-muted-foreground">Ijtimoiy tarmoqlar</div>
              <div className="mt-3 flex flex-wrap gap-3">
                {social.telegram && (
                  <a
                    href={social.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-maroon"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {social.telegramLabel || "Telegram"}
                  </a>
                )}
                {social.instagram && (
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted"
                  >
                    {social.instagramLabel || "Instagram"}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Xabar yuborish — backend yo'q, shuning uchun Telegram orqali */}
        <div className="h-fit rounded-2xl border border-border bg-card p-5">
          <h2 className="font-serif text-xl font-bold">Xabar yuborish</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Formani to'ldirsangiz, xabar Telegram orqali yuboriladi.
          </p>

          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label htmlFor="c-name" className="block text-sm font-medium">
                Ismingiz
              </label>
              <input
                id="c-name"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="c-phone" className="block text-sm font-medium">
                Telefon
              </label>
              <input
                id="c-phone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                placeholder="+998 90 123 45 67"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="c-msg" className="block text-sm font-medium">
                Xabar
              </label>
              <textarea
                id="c-msg"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </div>

            {messageHref ? (
              <a
                href={sent ? messageHref : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!sent}
                onClick={(e) => {
                  if (!sent) {
                    e.preventDefault();
                    setSent(true);
                  }
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-maroon"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {sent ? "Telegramda ochish" : "Xabarni tayyorlash"}
              </a>
            ) : (
              <p className="text-sm text-muted-foreground">
                Telegram havolasi <code>src/config/site.ts</code> faylida
                to'ldirilishi kerak.
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
