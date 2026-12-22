const steps = [
  {
    title: 'Free 1-Page Audit',
    body: 'We review your live website and send a one-page report: technical and schema issues, missing service and city pages, AI-search visibility gaps, and the top three quick wins. Real findings from your site, not a generic checklist.',
  },
  {
    title: 'Fix the Foundation',
    body: 'Service pages, city pages, schema, FAQs, and Google Business Profile alignment so the site matches how Florida homeowners actually search for AC repair, drain cleaning, roof replacement, panel upgrades, and emergency home service.',
  },
  {
    title: 'Monthly Tracking & Growth',
    body: 'Google rankings and AI-assistant visibility checks every month, with a short report on what moved and what to fix next. You always know whether the shop is easier to find.',
  },
]

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <p className="section-kicker">How it works</p>
        <h2>Three steps. No agency maze.</h2>
        <p className="section-lead">
          Start with the audit. If the findings are useful, we fix the foundation and keep watch
          each month. You stay focused on the trucks, the techs, and the calls.
        </p>
        <div className="steps">
          {steps.map((step, index) => (
            <article className="step" key={step.title}>
              <div className="step-num">{String(index + 1).padStart(2, '0')}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
