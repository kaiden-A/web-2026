import Link from "next/link";
import { Updated } from "@/components/ui/answer-block";
import { siteAnswer } from "@/data/site";

export function SiteSummary() {
  return (
    <section
      className="site-answer section"
      aria-labelledby="site-answer-title"
    >
      <div className="wrap section-masthead">
        <p className="section-masthead__label" aria-hidden="true">
          <span>THE</span> SHORT ANSWER
        </p>
        <div className="section-masthead__aside">
          <h2 className="section-title" id="site-answer-title">
            What is Rantau UK?
          </h2>
          <p className="section-body">{siteAnswer}</p>
          <div className="related-links">
            <Link className="related-link" href="/history">
              Read the full Rantau UK history
            </Link>
            <Link className="related-link" href="/committee">
              Meet the committee
            </Link>
            <Link className="related-link" href="/tickets">
              See Festival Rantau ticket prices
            </Link>
            <Link className="related-link" href="/festival-rantau-2027">
              Explore Festival Rantau 2027
            </Link>
          </div>
          <Updated />
        </div>
      </div>
    </section>
  );
}
