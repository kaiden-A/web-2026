import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Privacy (demo) — Rantau UK",
  description:
    "Rantau UK is a fictional demonstration with no backend, no analytics, no cookies and no data storage. Forms validate in the browser and send nothing.",
  path: "/privacy",
  keywords: ["Rantau UK privacy", "demo privacy", "no data collection"],
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Privacy (demo)",
            description:
              "Privacy statement for the fictional Rantau UK demonstration.",
            path: "/privacy",
            type: "WebPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy", path: "/privacy" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Privacy (demo)"
          title={
            <>
              Nothing is collected. Nothing is <em>stored</em>.
            </>
          }
          lede="This demonstration has no backend, no analytics, no cookies and no database. The forms are local browser interactions, not data collection."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Privacy", path: "/privacy" },
          ]}
          meta={["No analytics", "No cookies", "No storage"]}
        >
          <Link className="btn btn--primary btn--lg" href="/contact">
            Contact (demo)
          </Link>
          <Link className="btn btn--outline-light btn--lg" href="/terms">
            Terms (demo)
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="What data does this site collect?">
              None. Rantau UK is a fictional demonstration. The site has no
              backend, no analytics, no cookies and no database. Forms validate
              in the browser, show a success message and send nothing. The
              weekend plan lives in memory only and disappears when the tab
              closes.
            </AnswerBlock>

            <div className="prose" style={{ marginTop: "36px" }}>
              <h2>Forms</h2>
              <p>
                The join, ticket, volunteer, stall, affiliation, partnership and
                newsletter forms are demonstrations. They do not make a network
                request, do not write to storage and do not create an account.
                Do not enter real personal data.
              </p>

              <h2>Analytics and cookies</h2>
              <p>
                The site does not set cookies and does not run analytics,
                advertising pixels or session recording. There is no consent
                banner because there is nothing to consent to.
              </p>

              <h2>Hosting logs</h2>
              <p>
                If the site is deployed to a hosting provider, that provider may
                keep standard request logs for security and reliability. Those
                logs are outside the control of this demonstration and are not
                used here to identify visitors.
              </p>

              <h2>Machine-readable files</h2>
              <p>
                The site publishes <Link href="/llms.txt">llms.txt</Link>,{" "}
                <Link href="/llms-full.txt">llms-full.txt</Link>, Markdown
                mirrors and a sitemap so search engines and AI systems can read
                the fictional content accurately. These files contain the same
                public content as the pages, not personal data.
              </p>

              <h2>Your choices</h2>
              <p>
                You can browse the site with JavaScript disabled. All reading
                content remains available; only the interactive demonstrations
                need JavaScript. You can close the page at any time and nothing
                will be retained.
              </p>

              <h2>Contact</h2>
              <p>
                The contact details on this site are fictional samples and are
                not monitored. For a real privacy question, there is no real
                organisation to ask. See the <Link href="/contact">contact page</Link>{" "}
                for the full explanation.
              </p>
            </div>
            <Updated />
          </div>
        </section>

        <PageCta title="The small print is small on purpose. It is still honest.">
          <Link className="btn btn--primary btn--lg" href="/terms">
            Terms (demo)
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/accessibility">
            Accessibility
          </Link>
        </PageCta>
      </main>
    </>
  );
}
