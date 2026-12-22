import { OWNER_NAME } from '../config.ts'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="hero-kicker">Local SEO & AI-search visibility for Florida home-service trades</p>
          <h1>Show Up First on Google and AI Answers Across Florida</h1>
          <p className="hero-copy">
            Florida Trade Growth helps independent residential HVAC, plumbing, roofing, and electrical shops get the
            homeowner call. We audit your live site, then fix the pages, schema, and local signals
            that decide who appears on Google, Maps, ChatGPT, Grok, and Google AI Overviews.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#free-audit">
              Request Your Free 1-Page Audit
            </a>
            <a className="btn btn-secondary" href="#audit-preview">
              See What&apos;s in the Audit
            </a>
          </div>
          <p className="hero-offer">
            Already know you want it fixed?{' '}
            <a href="#pricing">$197 48-Hour Quick-Fix &rarr;</a>
          </p>
          <p className="hero-meta">
            Run by {OWNER_NAME}. Remote service for independent shops in Tampa, Orlando,
            Jacksonville, and across Florida.
          </p>
        </div>
        <aside className="search-card" aria-label="Example of a missed homeowner search">
          <div className="search-card-head">
            <p>Homeowner search</p>
            <strong>“AC repair Tampa”</strong>
          </div>
          <div className="search-card-body">
            <div className="search-row">
              <span>Google Maps / local pack</span>
              <strong>Shops with complete service pages and a current profile</strong>
              <p>The homeowner calls one of the three names they can see without scrolling.</p>
            </div>
            <div className="search-row is-gap">
              <span>Your shop, if the site is thin</span>
              <strong>Hard to match to the actual job</strong>
              <p>
                A five-page brochure site with no AC repair page, no city page, and no FAQ schema
                gives Google and AI assistants little to cite.
              </p>
            </div>
            <div className="search-row">
              <span>AI answers</span>
              <strong>ChatGPT, Grok, and AI Overviews name shops that published the answer</strong>
              <p>If your site never answers the question, another company gets recommended.</p>
            </div>
          </div>
          <p className="search-card-foot">
            The free audit shows which of these gaps are on your live website.
          </p>
        </aside>
      </div>
    </section>
  )
}
