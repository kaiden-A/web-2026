import type { ReactNode } from "react";

export function PageCta({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="page-cta">
      <div className="wrap">
        <div className="page-cta__inner">
          <h2 className="page-cta__title">{title}</h2>
          <div className="page-hero__actions">{children}</div>
        </div>
      </div>
    </section>
  );
}
