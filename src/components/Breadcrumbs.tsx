import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  to?: string;
}

/** Non-havolalar — navigatsiyani tushunarli qiladi va SEO'ga foydali */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Navigatsiya zanjiri">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {item.to ? (
              <Link to={item.to} className="hover:text-primary hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
            {i < items.length - 1 && (
              <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
