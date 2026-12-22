import { BUSINESS_NAME, CONTACT_EMAIL, SERVICE_AREA } from '../config.ts'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <strong>{BUSINESS_NAME}</strong>
          <p className="footer-meta">Serving {SERVICE_AREA}</p>
        </div>
        <div>
          <p>Contact</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </footer>
  )
}
