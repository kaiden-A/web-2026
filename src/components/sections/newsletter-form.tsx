"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";

export function NewsletterForm() {
  const [status, setStatus] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="wrap">
        <div className="newsletter__panel">
          <div className="newsletter__copy">
            <p className="newsletter__label">A letter from the table</p>
            <h2 className="newsletter__title" id="newsletter-title">
              Keep a seat warm.
            </h2>
            <p className="newsletter__body">
              One short email a month: chapter news, festival announcements, and
              the odd recipe from home. No noise, and never your data.
            </p>
            <p className="newsletter__demo">
              <span aria-hidden="true" /> Demo only — nothing is sent or stored.
            </p>
          </div>
          <form
            className={`newsletter__form${sent ? " is-sent" : ""}`}
            aria-labelledby="newsletter-title"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              if (!form.checkValidity()) {
                form.reportValidity();
                return;
              }
              const data = new FormData(form);
              const firstName =
                String(data.get("name") ?? "").trim().split(" ")[0] || "friend";
              setStatus(
                `Thank you, ${firstName}. This is a demo — nothing was sent or stored.`,
              );
              form.reset();
              setSent(true);
            }}
          >
            <div className="newsletter__field">
              <label htmlFor="newsletter-name">First name</label>
              <input
                id="newsletter-name"
                name="name"
                type="text"
                autoComplete="given-name"
                placeholder="Aina"
                required
              />
            </div>
            <div className="newsletter__field">
              <label htmlFor="newsletter-email">Email address</label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="aina@example.com"
                required
              />
            </div>
            <button className="btn btn--primary" type="submit">
              Keep me posted <Icon name="i-arrow-right" />
            </button>
            <p className="newsletter__status" role="status" aria-live="polite">
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
