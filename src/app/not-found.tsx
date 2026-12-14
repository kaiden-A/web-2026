import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Rantau UK (Demo)" },
  robots: { index: false, follow: false },
  alternates: { canonical: undefined },
};

export default function NotFound() {
  return (
    <main className="error-page" id="main">
      <div className="error-card">
        <div className="error-seal" aria-hidden="true">
          <span>
            <strong>404</strong>
            off the map
          </span>
        </div>
        <p className="error-code">404 · Off the field</p>
        <h1>
          Far from <em>home?</em>
        </h1>
        <p>
          This path is not on the map. Riverside Fields is fictional, and so is
          this page. The network, the history and Festival Rantau 2027 are all
          one step back.
        </p>
        <Link className="btn btn--primary btn--lg" href="/">
          Back to Rantau UK
        </Link>
        <p className="demo">
          Demo content — fictional organisation. Created for the WEB &apos;26
          hackathon.
        </p>
      </div>
    </main>
  );
}
