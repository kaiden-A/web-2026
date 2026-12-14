import { content } from "@/data/content";

export function KeyFacts({
  exclude = [],
  label = "Rantau UK key facts",
}: {
  exclude?: string[];
  label?: string;
}) {
  const facts = content.about.key_facts.filter(
    (fact) => !exclude.includes(fact.label),
  );

  return (
    <div className="fact-grid" aria-label={label}>
      {facts.map((fact) => (
        <div className="fact-grid__item" key={fact.label}>
          <p className="fact-grid__value">{fact.value}</p>
          <p className="fact-grid__label">{fact.label}</p>
        </div>
      ))}
    </div>
  );
}
