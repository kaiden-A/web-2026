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
  title: "Accessibility — Rantau UK",
  description:
    "Rantau UK targets WCAG 2.2 AA with keyboard access, visible focus, native dialogs and reduced-motion support. Read what works and what remains limited.",
  path: "/accessibility",
  keywords: [
    "Rantau UK accessibility",
    "WCAG 2.2 AA",
    "accessible community website",
  ],
});

export default function AccessibilityPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Accessibility",
            description:
              "Accessibility statement for the fictional Rantau UK demonstration.",
            path: "/accessibility",
            type: "WebPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Accessibility", path: "/accessibility" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Accessibility"
          title={
            <>
              Built for keyboard, screen reader and <em>reduced motion</em>.
            </>
          }
          lede="Rantau UK targets WCAG 2.2 AA. The page works without JavaScript, every control has a visible focus state, and motion is optional."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Accessibility", path: "/accessibility" },
          ]}
          meta={["WCAG 2.2 AA target", "Keyboard tested", "Reduced motion supported"]}
        >
          <Link className="btn btn--primary btn--lg" href="/faq">
            Read the FAQ
          </Link>
          <Link className="btn btn--outline-light btn--lg" href="/contact">
            Contact (demo)
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="Is this site accessible?">
              The demonstration targets WCAG 2.2 AA. It has semantic landmarks,
              one main heading per page, a skip link, visible focus rings, native
              dialogs with focus return, labelled forms, keyboard-operable tabs
              and filters, reduced-motion alternatives and text contrast of at
              least 4.5:1 on its surfaces.
            </AnswerBlock>

            <div className="prose" style={{ marginTop: "36px" }}>
              <h2>What works</h2>
              <ul>
                <li>Every page is readable with JavaScript disabled.</li>
                <li>The menu, dialogs, glossary, photo viewer and plan return focus when closed.</li>
                <li>Tabs support arrow keys, Home and End; filters use pressed states.</li>
                <li>Motion is removed under <code>prefers-reduced-motion: reduce</code>.</li>
                <li>Forms use visible labels, native validation and live status messages.</li>
                <li>Charts, maps and portraits have text alternatives or descriptions.</li>
              </ul>

              <h2>How it was tested</h2>
              <p>
                The site is checked with Playwright interaction tests, axe
                accessibility scans and manual keyboard passes at 320, 390, 768,
                1280, 1440 and 1920 pixels. The original static build reported
                zero axe violations; the Next.js build keeps the same target.
              </p>

              <h2>Known limitations</h2>
              <ul>
                <li>The content is fictional, so it cannot help with a real support need.</li>
                <li>Some illustrations are decorative and described only in nearby text.</li>
                <li>The demo forms do not submit, by design.</li>
                <li>Automated tests cannot cover every assistive technology combination.</li>
              </ul>

              <h2>Feedback</h2>
              <p>
                The contact details are fictional samples and are not monitored.
                There is no real organisation to send accessibility feedback to.
                This statement is part of the demonstration.
              </p>
            </div>
            <Updated />
          </div>
        </section>

        <PageCta title="Accessibility is a baseline, not a badge.">
          <Link className="btn btn--primary btn--lg" href="/privacy">
            Privacy (demo)
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/terms">
            Terms (demo)
          </Link>
        </PageCta>
      </main>
    </>
  );
}
