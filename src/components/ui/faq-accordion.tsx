import { type FaqItem } from "@/data/faq";

export function FaqAccordion({
  items,
  grouped = false,
}: {
  items: FaqItem[];
  grouped?: boolean;
}) {
  if (!grouped) {
    return (
      <div className="faq-list">
        {items.map((item) => (
          <details className="faq-item" id={item.id} key={item.id}>
            <summary>{item.question}</summary>
            <div className="faq-item__answer">{item.answer}</div>
          </details>
        ))}
      </div>
    );
  }

  const groups = Array.from(new Set(items.map((item) => item.group)));

  return (
    <div>
      {groups.map((group) => (
        <section className="faq-group" key={group}>
          <h2 className="faq-group__title">{group}</h2>
          <div className="faq-list">
            {items
              .filter((item) => item.group === group)
              .map((item) => (
                <details className="faq-item" id={item.id} key={item.id}>
                  <summary>{item.question}</summary>
                  <div className="faq-item__answer">{item.answer}</div>
                </details>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
