import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

interface PageHeroProps {
  label: string;
  title: ReactNode;
  lede: string;
  crumbs?: Crumb[];
  meta?: string[];
  children?: ReactNode;
}

export function PageHero({
  label,
  title,
  lede,
  crumbs,
  meta,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <p className="page-hero__label">{label}</p>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__lede">{lede}</p>
        {meta && meta.length ? (
          <p className="page-hero__meta">
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        ) : null}
        {children ? <div className="page-hero__actions">{children}</div> : null}
      </div>
    </section>
  );
}
