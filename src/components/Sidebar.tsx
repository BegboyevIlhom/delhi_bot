import { NavLink } from "react-router-dom";
import { ChevronRight, LayoutGrid } from "lucide-react";
import { categories } from "../data/catalog";

/** Chap yon kategoriya ro'yxati (lg'dan katta ekranlarda) */
export function Sidebar() {
  return (
    <aside
      aria-label="Mahsulotlar katalogi"
      className="hidden h-fit rounded-2xl border border-border bg-card p-3 lg:block"
    >
      <h2 className="flex items-center gap-3 border-b border-border px-2 pb-3 pt-1 font-serif text-lg font-semibold">
        <LayoutGrid className="h-5 w-5 text-primary" aria-hidden="true" />
        Mahsulotlar katalogi
      </h2>
      <nav>
        {categories.map(({ slug, name, icon: Icon }) => (
          <NavLink
            key={slug}
            to={`/katalog/${slug}`}
            className={({ isActive }) =>
              `flex items-center gap-3 border-b border-border/60 px-2 py-3 text-sm transition-colors last:border-b-0 hover:text-primary ${
                isActive ? "font-semibold text-primary" : ""
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex-1">{name}</span>
            <ChevronRight className="h-4 w-4 opacity-50" aria-hidden="true" />
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
