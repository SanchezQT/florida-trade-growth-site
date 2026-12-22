import { useMemo, useState, type FormEvent } from 'react'
import { CONTACT_EMAIL, OWNER_NAME } from '../config.ts'

type Trade = 'HVAC' | 'Plumbing' | 'Roofing' | 'Electrical' | 'Multi-trade'

type FormValues = {
  name: string
  company: string
  website: string
  city: string
  email: string
  trade: Trade | ''
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyValues: FormValues = {
  name: '',
  company: '',
  website: '',
  city: '',
  email: '',
  trade: '',
}

function normalizeWebsite(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function isValidWebsite(value: string): boolean {
  try {
    const url = new URL(normalizeWebsite(value))
    return Boolean(url.hostname.includes('.'))
  } catch {
    return false
  }
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Enter your name.'
  }
  if (values.company.trim().length < 2) {
    errors.company = 'Enter your company name.'
  }
  if (!isValidWebsite(values.website)) {
    errors.website = 'Enter a valid website URL.'
  }
  if (values.city.trim().length < 2) {
    errors.city = 'Enter the city you serve from.'
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.trade) {
    errors.trade = 'Select your primary trade.'
  }

  return errors
}

function buildRequestText(values: FormValues): string {
  return [
    'Free 1-page audit request',
    '',
    `Name: ${values.name.trim()}`,
    `Company: ${values.company.trim()}`,
    `Website: ${normalizeWebsite(values.website)}`,
    `City: ${values.city.trim()}`,
    `Email: ${values.email.trim()}`,
    `Trade: ${values.trade}`,
  ].join('\n')
}

function buildMailto(values: FormValues): string {
  const subject = `Free audit request — ${values.company.trim()}`
  const body = `${buildRequestText(values)}\n\nPlease send the 1-page audit to this email.`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function AuditForm() {
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState<FormValues | null>(null)
  const [copyStatus, setCopyStatus] = useState('')

  const requestText = useMemo(
    () => (submitted ? buildRequestText(submitted) : ''),
    [submitted],
  )
  const mailtoHref = submitted ? buildMailto(submitted) : `mailto:${CONTACT_EMAIL}`

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const order: Array<keyof FormValues> = ['name', 'company', 'website', 'city', 'email', 'trade']
      const firstInvalid = order.find((key) => nextErrors[key])
      if (firstInvalid === 'trade') {
        event.currentTarget.querySelector<HTMLInputElement>('input[name="trade"]')?.focus()
      } else if (firstInvalid) {
        document.getElementById(firstInvalid)?.focus()
      }
      return
    }
    setSubmitted(values)
    setCopyStatus('')
  }

  async function copyDetails() {
    try {
      await navigator.clipboard.writeText(`${requestText}\n\nSend to: ${CONTACT_EMAIL}`)
      setCopyStatus('Request details copied.')
    } catch {
      setCopyStatus('Copy failed. Select the details and copy them manually.')
    }
  }

  function editRequest() {
    if (submitted) {
      setValues(submitted)
    }
    setSubmitted(null)
    setErrors({})
    setCopyStatus('')
  }

  return (
    <section className="section contact" id="free-audit">
      <div className="wrap contact-grid">
        <div>
          <p className="section-kicker">Free audit</p>
          <h2>Request your free 1-page site audit</h2>
          <p className="section-lead">
            Share the shop details below. {OWNER_NAME} will review the live website and send a
            one-page audit. Prefer to write directly? Use the email on this page.
          </p>
          <div className="direct-card">
            <p>
              <strong>Direct contact</strong>
            </p>
            <p>Florida Trade Growth is run by {OWNER_NAME}.</p>
            <a className="email-link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="form-card">
          {submitted ? (
            <div className="confirm" role="status">
              <div className="confirm-banner">Your audit request is ready to send.</div>
              <p>
                This page does not store your details on a server. Open your email app to send the
                request, or copy the details and paste them into a message to {CONTACT_EMAIL}.
              </p>
              <pre className="confirm-summary">{requestText}</pre>
              <div className="confirm-actions">
                <a className="btn btn-primary" href={mailtoHref}>
                  Open email to send
                </a>
                <button className="btn btn-secondary" type="button" onClick={copyDetails}>
                  Copy request details
                </button>
                <button className="btn btn-secondary" type="button" onClick={editRequest}>
                  Edit request
                </button>
              </div>
              {copyStatus ? <p className="copy-status">{copyStatus}</p> : null}
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    onChange={(event) => updateField('name', event.target.value)}
                  />
                  {errors.name ? (
                    <span className="field-error" id="name-error">
                      {errors.name}
                    </span>
                  ) : null}
                </div>
                <div className="field">
                  <label htmlFor="company">Company Name</label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    value={values.company}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'company-error' : undefined}
                    onChange={(event) => updateField('company', event.target.value)}
                  />
                  {errors.company ? (
                    <span className="field-error" id="company-error">
                      {errors.company}
                    </span>
                  ) : null}
                </div>
                <div className="field">
                  <label htmlFor="website">Website URL</label>
                  <input
                    id="website"
                    name="website"
                    inputMode="url"
                    autoComplete="url"
                    placeholder="https://yourshop.com"
                    value={values.website}
                    aria-invalid={Boolean(errors.website)}
                    aria-describedby={errors.website ? 'website-error' : undefined}
                    onChange={(event) => updateField('website', event.target.value)}
                  />
                  {errors.website ? (
                    <span className="field-error" id="website-error">
                      {errors.website}
                    </span>
                  ) : null}
                </div>
                <div className="field">
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Tampa"
                    value={values.city}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'city-error' : undefined}
                    onChange={(event) => updateField('city', event.target.value)}
                  />
                  {errors.city ? (
                    <span className="field-error" id="city-error">
                      {errors.city}
                    </span>
                  ) : null}
                </div>
                <div className="field field-full">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    onChange={(event) => updateField('email', event.target.value)}
                  />
                  {errors.email ? (
                    <span className="field-error" id="email-error">
                      {errors.email}
                    </span>
                  ) : null}
                </div>
                <fieldset
                  className="trade-fieldset field-full"
                  aria-invalid={Boolean(errors.trade)}
                  aria-describedby={errors.trade ? 'trade-error' : undefined}
                >
                  <legend className="trade-legend">Trade</legend>
                  <div className="trade-options">
                    {(['HVAC', 'Plumbing', 'Roofing', 'Electrical', 'Multi-trade'] as const).map((trade) => (
                      <label className="trade-option" key={trade}>
                        <input
                          type="radio"
                          name="trade"
                          value={trade}
                          checked={values.trade === trade}
                          onChange={() => updateField('trade', trade)}
                        />
                        <span>{trade}</span>
                      </label>
                    ))}
                  </div>
                  {errors.trade ? (
                    <span className="field-error" id="trade-error">
                      {errors.trade}
                    </span>
                  ) : null}
                </fieldset>
              </div>
              <div className="form-actions">
                <button className="btn btn-primary btn-block" type="submit">
                  Request Your Free 1-Page Audit
                </button>
              </div>
              <p className="form-note">
                No account required. After you submit, you can email the request to {CONTACT_EMAIL}{' '}
                or copy the details.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
