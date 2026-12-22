const gaps = [
  {
    title: 'Thin brochure sites',
    body: 'A five-page site with Home, About, Services, Reviews, and Contact. There is no dedicated AC repair, water heater, roof repair, or electrical panel page, and no city page for the towns you actually serve. Google has little to rank, and a homeowner has little to trust.',
  },
  {
    title: 'Missing LocalBusiness and FAQ schema',
    body: 'The site never tells search engines, in a structured way, who you are, where you work, or which questions you answer every day. Google and AI assistants are left to guess.',
  },
  {
    title: 'Outdated or broken pages',
    body: 'Old phone numbers, 404s, leftover “coming soon” pages, or a mobile layout that hides the call button. A homeowner with a broken AC, roof leak, or tripped panel will not wait around to figure it out.',
  },
  {
    title: 'No answers for AI assistants',
    body: 'ChatGPT, Grok, and Google AI Overviews recommend shops that publish clear answers: what you fix, which cities you cover, and how emergency service works. If those answers are missing, another shop gets named.',
  },
]

export function Gaps() {
  return (
    <section className="section gaps" id="what-we-fix">
      <div className="wrap">
        <p className="section-kicker">What we fix</p>
        <h2>Why great shops get overlooked</h2>
        <p className="section-lead">
          Most independent Florida HVAC, plumbing, roofing, and electrical companies do solid work. The website often
          does not show it. These are the gaps that keep a good shop off the first screen.
        </p>
        <div className="gap-grid">
          {gaps.map((gap, index) => (
            <article className="gap-card" key={gap.title}>
              <span className="gap-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{gap.title}</h3>
              <p>{gap.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
