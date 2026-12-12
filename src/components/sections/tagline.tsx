import { Gloss } from "@/components/site/glossary";
import { TaglineReveal } from "@/components/site/tagline-reveal";

export function Tagline() {
  return (
    <section
      className="tagline edge-top"
      aria-label="Why the network exists"
      data-reveal
    >
      <div className="wrap tagline__inner">
        <TaglineReveal>
          To{" "}
          <Gloss
            term="merantau"
            definition="To leave home to find your way in the world. The root of rantau, and of every story on this page."
          >
            merantau
          </Gloss>{" "}
          is to leave home to find your way in the world. Across seven chapters
          and forty two associations, no one has to find it alone.
        </TaglineReveal>
        <div className="tagline__foot">
          <span className="tagline__sign">Rantau UK · 1998 to 2026</span>
          <span className="tagline__thread" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
