import {
  QUICK_FIX_CHECKOUT_URL,
  STARTER_CHECKOUT_URL,
  CORE_CHECKOUT_URL,
} from '../config.ts'

export function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <p className="section-kicker">Pricing</p>
        <h2>Transparent, flat-rate pricing with no long-term contracts</h2>
        <p className="section-lead">
          100% online and email-first—no sales calls, no retainers you can&apos;t leave. Start with
          a $197 48-hour fix or go straight into a month-to-month plan.
        </p>
        <div className="plan-grid">
          <article className="plan-card is-featured" aria-labelledby="plan-quick-fix">
            <p className="plan-badge">Fastest start</p>
            <h3 id="plan-quick-fix">48-Hour Google &amp; AI Search Quick-Fix</h3>
            <p className="plan-price">
              <strong>$197</strong>
              <span>one-time</span>
            </p>
            <ul className="pricing-points">
              <li>Fix your #1 verified website gap.</li>
              <li>Validated trade (HVAC/Plumber/Roofing/Electrical) + FAQPage JSON-LD schema.</li>
              <li>Google Business Profile tune-up.</li>
              <li>Before/After proof sheet delivered by email within 48 hours.</li>
            </ul>
            <p className="plan-credit">
              <strong>100% credited toward Month 1</strong> if you move to Starter ($100 Month 1) or
              Core ($300 Month 1) within 30 days.
            </p>
            <div className="plan-cta">
              <a
                className="btn btn-primary btn-block"
                href={QUICK_FIX_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book 48-Hour Quick-Fix — $197
              </a>
              <p className="plan-note">Self-serve Stripe checkout · Delivered in 48 hrs</p>
            </div>
          </article>

          <article className="plan-card" aria-labelledby="plan-starter">
            <p className="plan-badge is-muted">Monthly upkeep</p>
            <h3 id="plan-starter">Starter — GBP &amp; AI-Search Upkeep</h3>
            <p className="plan-price">
              <strong>$297</strong>
              <span>/ month</span>
            </p>
            <ul className="pricing-points">
              <li>Ongoing Google Business Profile optimization, posts, services &amp; Q&amp;As.</li>
              <li>Schema &amp; FAQ upkeep so Google and AI assistants keep citing your shop.</li>
              <li>Monthly visibility check across Google Maps, ChatGPT, Grok &amp; AI Overviews.</li>
              <li>100% email-first updates, zero meetings, cancel anytime.</li>
            </ul>
            <div className="plan-cta">
              <a
                className="btn btn-secondary btn-block"
                href={STARTER_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Starter Plan — $297/mo
              </a>
              <p className="plan-note">Month-to-month · Self-serve Stripe checkout</p>
            </div>
          </article>

          <article className="plan-card" aria-labelledby="plan-core">
            <p className="plan-badge is-muted">Full local growth</p>
            <h3 id="plan-core">Core — Local SEO + AI-Search Growth</h3>
            <p className="plan-price">
              <strong>$497</strong>
              <span>/ month</span>
            </p>
            <ul className="pricing-points">
              <li>Everything in Starter, plus dedicated service pages and city pages each month.</li>
              <li>Technical SEO fixes, structured schema expansion, and homeowner FAQ clusters.</li>
              <li>Full Google Maps + AI-search ranking tracking across your service area.</li>
              <li>100% email-first reporting, no bloated agency fees, cancel anytime.</li>
            </ul>
            <div className="plan-cta">
              <a
                className="btn btn-secondary btn-block"
                href={CORE_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Core Plan — $497/mo
              </a>
              <p className="plan-note">Month-to-month · Self-serve Stripe checkout</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
