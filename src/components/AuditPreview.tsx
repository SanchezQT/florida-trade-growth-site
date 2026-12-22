export function AuditPreview() {
  return (
    <section className="section preview" id="audit-preview">
      <div className="wrap preview-grid">
        <div className="preview-copy">
          <p className="section-kicker">Sample audit</p>
          <h2>What you receive in the free 1-page audit</h2>
          <p className="section-lead">
            A short, practical report built from your live site. You can read it in a few minutes
            and decide whether the gaps are worth fixing. No 40-page deck. No invented rankings.
          </p>
          <ul className="preview-includes">
            <li>
              <strong>Technical & Schema Check</strong>
              <span>LocalBusiness markup, FAQ schema, titles, and other crawl basics.</span>
            </li>
            <li>
              <strong>Missing Service / City Pages</strong>
              <span>The AC repair, plumbing, and city pages a thin site usually lacks.</span>
            </li>
            <li>
              <strong>AI-Search Visibility Gaps</strong>
              <span>Whether ChatGPT, Grok, and Google AI Overviews have answers to cite.</span>
            </li>
            <li>
              <strong>Top 3 Quick Wins</strong>
              <span>The first fixes most likely to help a homeowner find and call the shop.</span>
            </li>
          </ul>
        </div>
        <article className="audit-doc" aria-label="Sample one-page audit preview">
          <header className="audit-doc-head">
            <div>
              <strong>1-Page Site Audit</strong>
              <span>Prepared for an independent HVAC shop · Tampa Bay</span>
              <div className="audit-meta">Live site reviewed · anonymized sample</div>
            </div>
            <div className="audit-badge">Sample</div>
          </header>
          <div className="audit-doc-body">
            <section className="audit-block">
              <h3>Technical & Schema Check</h3>
              <ul>
                <li>LocalBusiness schema is missing, so service area and contact details are unstructured.</li>
                <li>No FAQ schema on the pages homeowners actually read before they call.</li>
                <li>Title tags repeat the company name and never mention AC repair or the city.</li>
              </ul>
            </section>
            <section className="audit-block">
              <h3>Missing Service / City Pages</h3>
              <ul>
                <li>No dedicated AC repair, AC replacement, or emergency service pages.</li>
                <li>No city pages for Tampa, Brandon, or Clearwater, even though those are core routes.</li>
                <li>The single Services page is too thin to rank for the jobs that fill the schedule.</li>
              </ul>
            </section>
            <section className="audit-block">
              <h3>AI-Search Visibility Gaps</h3>
              <ul>
                <li>ChatGPT, Grok, and Google AI Overviews have no clear answers to cite from this site.</li>
                <li>Hours, emergency availability, and service cities are buried or inconsistent.</li>
              </ul>
            </section>
            <section className="audit-block">
              <h3>Top 3 Quick Wins</h3>
              <ol className="quick-wins">
                <li>Publish a dedicated AC repair page with service cities, response times, and a clear call button.</li>
                <li>Add LocalBusiness and FAQ schema that match the Google Business Profile.</li>
                <li>Fix the broken mobile contact path and the outdated phone number on the footer.</li>
              </ol>
            </section>
          </div>
        </article>
      </div>
    </section>
  )
}
