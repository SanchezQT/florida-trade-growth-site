import { QUICK_FIX_CHECKOUT_URL } from '../config.ts'

export function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <p className="section-kicker">Engagement</p>
        <h2>Two simple ways to get started</h2>
        <p className="section-lead">
          Built for independent Florida shops—a fixed-price 48-hour fix if you want one clear
          problem handled fast, or productized monthly work with no long-term contracts and zero
          fluff.
        </p>
        <div className="plan-grid">
          <article className="plan-card is-featured" aria-labelledby="plan-quick-fix">
            <p className="plan-badge">Recommended fast start</p>
            <h3 id="plan-quick-fix">48-Hour Google &amp; AI Search Quick-Fix</h3>
            <p className="plan-price">
              <strong>$399</strong>
              <span>one-time</span>
            </p>
            <ul className="pricing-points">
              <li>Fix your #1 verified website gap.</li>
              <li>Validated HVACBusiness/Plumber + FAQPage JSON-LD schema.</li>
              <li>Google Business Profile tune-up.</li>
              <li>Before/After proof sheet, delivered within 48 hours.</li>
            </ul>
            <p className="plan-credit">
              <strong>100% credited toward Month 1</strong> if you continue on a monthly plan within
              30 days.
            </p>
            <div className="plan-cta">
              <a
                className="btn btn-primary btn-block"
                href={QUICK_FIX_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book 48-Hour Quick-Fix — $399
              </a>
              <p className="plan-note">Secure checkout via Stripe · No long-term contract</p>
            </div>
          </article>

          <article className="plan-card" aria-labelledby="plan-monthly">
            <p className="plan-badge is-muted">Ongoing</p>
            <h3 id="plan-monthly">Monthly Local SEO + AI-Search Growth</h3>
            <p className="plan-price plan-price-text">
              <strong>Monthly</strong>
              <span>no long-term contract</span>
            </p>
            <p className="plan-copy">
              You start with the free audit. If the findings are useful and you want the work done,
              we move to a straightforward monthly engagement: fix the foundation, then track Google
              rankings and AI-assistant visibility.
            </p>
            <ul className="pricing-points">
              <li>Clear monthly scope built around service pages, city pages, schema, FAQs, and GBP.</li>
              <li>No long-term contract. Stay because the shop is easier to find, not because you are locked in.</li>
              <li>No bloated agency package, unused dashboards, or weekly meetings that eat a morning.</li>
            </ul>
            <div className="plan-cta">
              <a className="btn btn-secondary btn-block" href="#free-audit">
                Request Free Audit
              </a>
              <p className="plan-note">See the live-site findings first. Then decide if monthly help is worth it.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
