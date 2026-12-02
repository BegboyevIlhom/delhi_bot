import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { categories } from "../data/catalog";
import { site, formatPrice } from "../config/site";
import { navLinks } from "./Header";

/**
 * TUZATISH: original footer bitta qatordan iborat edi —
 * "© 2026 Delhi Shop". Telefon, manzil, ish vaqti, ijtimoiy
 * tarmoqlar va to'lov/yetkazib berish ma'lumotlari yo'q edi.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const { contacts, social, delivery } = site;

  return (
    <footer className="mt-12 bg-maroon text-maroon-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brend + kontakt */}
        <div>
          <div className="font-serif text-2xl font-bold text-gold">{site.name}</div>
          <p className="mt-2 text-sm text-maroon-foreground/80">{site.tagline}</p>

          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={contacts.phoneHref}
                className="flex items-center gap-2 hover:text-gold"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {contacts.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contacts.email}`}
                className="flex items-center gap-2 hover:text-gold"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {contacts.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{contacts.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {contacts.workHours}
            </li>
          </ul>

          {(social.telegram || social.instagram) && (
            <div className="mt-4 flex gap-3">
              {social.telegram && (
                <a
                  href={social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs hover:bg-primary"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Telegram
                </a>
              )}
              {social.instagram && (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gold/40 px-3 py-1.5 text-xs hover:bg-primary"
                >
                  Instagram
                </a>
              )}
            </div>
          )}
        </div>

        {/* Sahifalar */}
        <nav aria-label="Sayt bo'limlari">
          <h2 className="font-serif text-lg font-semibold text-gold">Sayt bo'limlari</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kategoriyalar */}
        <nav aria-label="Kategoriyalar">
          <h2 className="font-serif text-lg font-semibold text-gold">Kategoriyalar</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/katalog/${c.slug}`} className="hover:text-gold">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Yetkazib berish va to'lov */}
        <div>
          <h2 className="font-serif text-lg font-semibold text-gold">
            Yetkazib berish va to'lov
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-maroon-foreground/85">
            <li>
              Toshkent: {formatPrice(delivery.tashkentPrice)} · {delivery.tashkentTime}
            </li>
            <li>
              Viloyatlar: {formatPrice(delivery.regionsPrice)} · {delivery.regionsTime}
            </li>
            <li>{formatPrice(delivery.freeFrom)} dan yuqori — bepul</li>
            <li>{delivery.returnDays} kun ichida qaytarish</li>
          </ul>
          <div className="mt-4">
            <div className="text-xs uppercase tracking-wider text-gold/80">
              To'lov usullari
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              {["Naqd", "Payme", "Click", "Uzum Bank", "Plastik karta"].map((m) => (
                <span
                  key={m}
                  className="rounded-md border border-gold/30 px-2 py-1 text-maroon-foreground/90"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/20 px-4 py-5 text-center text-sm text-maroon-foreground/70">
        © {year} {site.name} — {site.tagline}
      </div>
    </footer>
  );
}
