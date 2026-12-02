import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { categories } from "../data/catalog";
import { useShop } from "../context/ShopContext";
import { site } from "../config/site";

export const navLinks = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/katalog", label: "Katalog" },
  { to: "/aksiyalar", label: "Aksiyalar" },
  { to: "/biz-haqimizda", label: "Biz haqimizda" },
  { to: "/yetkazib-berish", label: "Yetkazib berish va to'lov" },
  { to: "/kontaktlar", label: "Kontaktlar" },
];

/** Savat/sevimlilar ikonkasi ustidagi sanoq nishoni */
function CountBadge({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="relative">
      {children}
      {n > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-bold text-gold-foreground">
          {n > 99 ? "99+" : n}
        </span>
      )}
    </span>
  );
}

function SearchForm({
  onDone,
  className = "",
  id,
}: {
  onDone?: () => void;
  className?: string;
  id: string;
}) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  return (
    <form
      role="search"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const query = q.trim();
        if (!query) return;
        navigate(`/qidiruv?q=${encodeURIComponent(query)}`);
        onDone?.();
      }}
    >
      {/* TUZATISH: original inputda label/aria-label yo'q edi */}
      <label htmlFor={id} className="sr-only">
        Mahsulot qidirish
      </label>
      <div className="flex items-center rounded-full border border-gold/40 px-4 py-2 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold">
        <Search className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
        <input
          id={id}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Mahsulot qidirish..."
          className="ml-2 w-full min-w-0 bg-transparent text-sm placeholder:text-maroon-foreground/60 focus:outline-none"
        />
        <button
          type="submit"
          className="ml-2 shrink-0 text-xs font-semibold text-gold hover:underline"
        >
          Qidir
        </button>
      </div>
    </form>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { cartCount, favorites } = useShop();
  const panelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  /* Drawer ochiq bo'lsa: Escape bilan yopish + fon scroll'ini to'xtatish */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      burgerRef.current?.focus();
    };
  }, [open]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors hover:bg-primary ${
      isActive ? "bg-primary" : ""
    }`;

  return (
    <header className="sticky top-0 z-40 bg-maroon text-maroon-foreground">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 lg:gap-6">
        {/* TUZATISH: mobil versiyada menyu umuman yo'q edi — hamburger qo'shildi */}
        <button
          ref={burgerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Menyuni ochish"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-ml-1 shrink-0 rounded-lg p-2 hover:bg-primary lg:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>

        <Link to="/" className="shrink-0" aria-label={`${site.name} — bosh sahifa`}>
          <div className="font-serif text-2xl font-bold text-gold sm:text-3xl">
            {site.name}
          </div>
          <div className="hidden text-[10px] tracking-[0.3em] text-gold/80 sm:block">
            HINDISTON MAHSULOTLARI
          </div>
        </Link>

        <nav aria-label="Asosiy menyu" className="hidden flex-1 items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <SearchForm id="search-desktop" className="ml-auto hidden w-64 md:block" />

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          {/* TUZATISH: bu ikonkalar oddiy SVG edi — bosilmas edi. Endi havola. */}
          <Link
            to="/sevimlilar"
            aria-label={`Sevimlilar (${favorites.length})`}
            className="rounded-lg p-2 hover:bg-primary"
          >
            <CountBadge n={favorites.length}>
              <Heart className="h-6 w-6" aria-hidden="true" />
            </CountBadge>
          </Link>
          <Link
            to="/savat"
            aria-label={`Savat (${cartCount})`}
            className="rounded-lg p-2 hover:bg-primary"
          >
            <CountBadge n={cartCount}>
              <ShoppingCart className="h-6 w-6" aria-hidden="true" />
            </CountBadge>
          </Link>
          <a
            href={site.contacts.phoneHref}
            aria-label={`Qo'ng'iroq qilish: ${site.contacts.phone}`}
            className="hidden rounded-lg p-2 hover:bg-primary sm:block"
          >
            <User className="h-6 w-6" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Mobil qidiruv — md'dan kichik ekranlarda header ostida */}
      <div className="border-t border-gold/20 px-4 pb-3 pt-2 md:hidden">
        <SearchForm id="search-mobile" />
      </div>

      {/* ---- Mobil drawer ---- */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Menyu"
            className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-maroon text-maroon-foreground shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gold/20 px-4 py-4">
              <span className="font-serif text-xl font-bold text-gold">Menyu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Menyuni yopish"
                className="rounded-lg p-2 hover:bg-primary"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobil menyu" className="px-2 py-2">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-sm ${
                      isActive ? "bg-primary" : "hover:bg-primary/60"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-2 border-t border-gold/20 px-2 py-2">
              <div className="px-3 py-2 font-serif text-sm font-semibold text-gold">
                Kategoriyalar
              </div>
              {categories.map(({ slug, name, icon: Icon }) => (
                <Link
                  key={slug}
                  to={`/katalog/${slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-primary/60"
                >
                  <Icon className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span className="flex-1">{name}</span>
                  <ChevronRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="mt-auto border-t border-gold/20 px-5 py-4 text-sm">
              <a href={site.contacts.phoneHref} className="block font-semibold text-gold">
                {site.contacts.phone}
              </a>
              <p className="mt-1 text-maroon-foreground/70">
                {site.contacts.workHours}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
