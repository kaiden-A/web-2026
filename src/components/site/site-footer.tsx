import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { DemoLink } from "@/components/site/demo-link";
import { content } from "@/data/content";
import { contentUpdatedLabel, socialLinks, topicNav } from "@/data/site";

const exploreLinks = [
  { href: "/", label: "About Rantau UK" },
  { href: "/history", label: "Our history" },
  { href: "/#vision", label: "Vision & mission" },
  { href: "/committee", label: "Committee 2025–2027" },
  { href: "/festival-rantau-2027", label: "Festival Rantau 2027" },
  { href: "/tickets", label: "Tickets and passes" },
  { href: "/#involved", label: "Get involved" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Link className="brand brand--footer" href="/">
              <svg
                className="brand__mark"
                viewBox="0 0 40 40"
                aria-hidden="true"
              >
                <use href="#logo-mark" />
              </svg>
              <span className="brand__word">
                Rantau <span className="brand__uk">UK</span>
              </span>
            </Link>
            <p className="footer__tagline">Far from home, close at heart.</p>
            <p className="footer__meaning">
              A network of Malaysians in Britain, from Aberdeen to Plymouth.
              Founded in London in 1998.
            </p>
            <div className="footer__demo" id="demo-note">
              <span className="footer__demo-dot" aria-hidden="true" />
              <p>
                <strong>Demo content — fictional organisation.</strong> Rantau
                UK, its people, history, figures, venues and contact details are
                invented for the WEB &apos;26 hackathon. Nothing here represents
                a real organisation.
              </p>
            </div>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <p className="footer__heading">Contact</p>
              <ul className="footer__list">
                <li>
                  <Icon name="i-mail" />
                  <span>{content.contact.email}</span>
                </li>
                <li>
                  <Icon name="i-mail" />
                  <span>{content.contact.festival_email}</span>
                </li>
                <li>
                  <Icon name="i-phone" />
                  <span>{content.contact.helpline}</span>
                </li>
                <li>
                  <Icon name="i-map-pin" />
                  <span>{content.contact.address}</span>
                </li>
              </ul>
              <p className="footer__sample">
                Sample details only. Nothing is monitored.
              </p>
            </div>

            <div className="footer__col">
              <p className="footer__heading">Follow</p>
              <ul className="footer__social">
                {socialLinks.map((social) => (
                  <li key={social.icon}>
                    <DemoLink label={social.label}>
                      <Icon name={social.icon} />
                      <span>{social.text}</span>
                    </DemoLink>
                  </li>
                ))}
              </ul>
              <p className="footer__sample">
                Demo handles. Links do not leave this site.
              </p>
            </div>

            <div className="footer__col">
              <p className="footer__heading">Explore</p>
              <ul className="footer__list footer__list--links">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <p className="footer__heading">More</p>
              <ul className="footer__list footer__list--links">
                {topicNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/accessibility">Accessibility</Link>
                </li>
              </ul>
              <p className="footer__sample">
                AI-readable:{" "}
                <a href="/llms.txt">llms.txt</a> ·{" "}
                <a href="/llms-full.txt">llms-full.txt</a> ·{" "}
                <a href="/sitemap.xml">sitemap.xml</a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © 2027 Rantau UK — a fictional organisation created for the WEB
            &apos;26 hackathon. Demo content only. Last updated{" "}
            {contentUpdatedLabel}.
          </p>
          <div className="footer__legal">
            <Link href="/privacy">Privacy (demo)</Link>
            <Link href="/terms">Terms (demo)</Link>
            <Link href="/#top">
              Back to top <Icon name="i-arrow-up-right" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
