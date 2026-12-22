import { useState } from 'react'
import { BUSINESS_NAME } from '../config.ts'
import { BrandMark } from './BrandMark.tsx'

const links = [
  { href: '#what-we-fix', label: 'What We Fix' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#free-audit', label: 'Free Audit' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="site-nav">
      <div className="wrap nav-inner">
        <a className="brand" href="#top" onClick={closeMenu}>
          <BrandMark />
          <span className="brand-name">{BUSINESS_NAME}</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        <nav id="site-menu" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary nav-cta" href="#free-audit" onClick={closeMenu}>
            Get Free Audit
          </a>
        </nav>
      </div>
    </header>
  )
}
