import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHeader({
  title,
  lead,
  crumbs,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
}) {
  return (
    <header className="space-y-3">
      <Breadcrumbs items={crumbs} />
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">{title}</h1>
      {lead && <p className="max-w-2xl text-muted-foreground">{lead}</p>}
    </header>
  );
}
