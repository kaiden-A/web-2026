import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function StatsBand() {
  return (
    <section className="stats-band edge-top" aria-labelledby="stats-title">
      <div className="wrap stats-band__inner">
        <div className="stats-band__head">
          <p className="stats-band__label">The network in numbers</p>
          <h2 className="stats-band__title" id="stats-title">
            Started at one kitchen table. Now set for thousands of them.
          </h2>
          <p className="stats-band__note">
            Five thousand eight hundred members, forty two associations and
            seven chapters. Not one of them is paid to be here.
          </p>
        </div>
        <dl className="stats-grid" data-reveal>
          <div className="stat">
            <dt>Affiliated associations</dt>
            <dd className="stat__value">42</dd>
            <dd className="stat__note">from Aberdeen to Plymouth</dd>
          </div>
          <div className="stat">
            <dt>Regional chapters</dt>
            <dd className="stat__value">7</dd>
            <dd className="stat__note">one thread across Britain</dd>
          </div>
          <div className="stat">
            <dt>Registered members</dt>
            <dd className="stat__value">
              5,800<span>+</span>
            </dd>
            <dd className="stat__note">students, families, professionals</dd>
          </div>
          <div className="stat">
            <dt>Volunteer-run</dt>
            <dd className="stat__value">
              100<span>%</span>
            </dd>
            <dd className="stat__note">every role unpaid</dd>
          </div>
        </dl>
        <div className="stats-band__actions">
          <Link className="btn btn--primary" href="/history">
            Read the full history
          </Link>
          <Link className="text-link" href="/#vision">
            Why we exist <Icon name="i-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
