import { AuditForm } from './components/AuditForm.tsx'
import { AuditPreview } from './components/AuditPreview.tsx'
import { Footer } from './components/Footer.tsx'
import { Gaps } from './components/Gaps.tsx'
import { Hero } from './components/Hero.tsx'
import { HowItWorks } from './components/HowItWorks.tsx'
import { Nav } from './components/Nav.tsx'
import { Pricing } from './components/Pricing.tsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Gaps />
        <HowItWorks />
        <AuditPreview />
        <Pricing />
        <AuditForm />
      </main>
      <Footer />
    </>
  )
}
