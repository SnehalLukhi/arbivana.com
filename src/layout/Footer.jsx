import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, Check, Clock, Heart, Mail, MapPin } from 'lucide-react'
import logo from '../assets/logo.svg'
import { FOOTER_SERVICES, QUICK_LINKS, SITE } from '../data/site'
import { Container } from '../components/ui'
import { EMAIL_RE } from '../components/FormFields'
import { track } from '../utils/tracking'

const Footer = () => {
  const year = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | checked

  // Front-end demo: the address is validated in the browser and is neither sent nor stored.
  const onSubscribe = (e) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setStatus('error')
      return
    }
    track('newsletter_demo_submit', { location: 'footer' })
    setStatus('checked')
    setEmail('')
  }

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-surface-sunk">
      <div className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-coral/10 blur-[140px]" aria-hidden="true" />

      {/* Newsletter band */}
      <div className="border-b border-line">
        <Container className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-xl font-bold text-strong">Get growth tips in your inbox</h3>
            <p className="mt-1 text-sm text-body">Monthly insights on performance marketing &amp; monetisation. No spam.</p>
          </div>
          <form onSubmit={onSubscribe} noValidate className="w-full md:w-auto">
            <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="newsletter-email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status !== 'idle') setStatus('idle')
                }}
                aria-invalid={status === 'error' ? 'true' : 'false'}
                aria-describedby="newsletter-status"
                placeholder="you@company.com"
                className="field-input !rounded-full !px-5 md:w-72"
              />
              <button type="submit" className="btn btn-primary flex-none">
                {status === 'checked' ? <Check className="h-4 w-4" aria-hidden="true" /> : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                Subscribe
              </button>
            </div>
            <p id="newsletter-status" role="status" className={`mt-2 text-xs ${status === 'error' ? 'text-coral-deep' : 'text-muted'}`}>
              {status === 'error' && 'Enter a valid email address'}
              {status === 'checked' && 'Email looks good. This is a front-end demo, so nothing was sent or saved.'}
            </p>
          </form>
        </Container>
      </div>

      <Container className="pb-8 pt-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="Arbivana home" className="inline-block">
              <img src={logo} alt="Arbivana" className="h-10 w-auto" width="185" height="40" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-body">
              Digital marketing and monetisation studio helping brands acquire customers, increase conversions, and grow revenue with data-driven campaigns.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Our Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.name}>
                  <Link to={s.href} className="text-body transition hover:text-coral-deep">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="text-body transition hover:text-coral-deep">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Contact Info</h3>
            <ul className="mt-5 space-y-4 text-sm text-body">
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-none text-coral-deep" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="transition hover:text-coral-deep">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-amber-deep" aria-hidden="true" />
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-coral-deep">
                  {SITE.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 flex-none text-coral-deep" aria-hidden="true" />
                <span>
                  {SITE.footerHours.map((h) => (
                    <span key={h} className="block">
                      {h}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-14 select-none text-center font-display text-[18vw] font-extrabold leading-none tracking-tighter text-transparent sm:text-[14vw] lg:text-[11rem]"
          style={{ WebkitTextStroke: '1px rgba(20,17,15,0.09)' }}
        >
          ARBIVANA
        </p>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {year} Arbivana. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="h-3.5 w-3.5 fill-coral text-coral-deep" aria-label="love" /> by Arbivana Team
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-body transition hover:border-coral/60 hover:text-coral-deep"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
