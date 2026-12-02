import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Mail, Menu, X } from 'lucide-react'
import logo from '../assets/logo.svg'
import { NAV, NAV_SERVICES, SITE } from '../data/site'

const isActive = (item, pathname) => (item.match ? pathname.startsWith(item.match) : pathname === item.href)

const Header = () => {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setServicesOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const openServices = () => {
    clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const closeServicesSoon = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top utility bar */}
      <div className="border-b border-line bg-white/90 text-xs text-body backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 sm:px-6">
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition hover:text-strong">
            <Mail className="h-3.5 w-3.5 text-coral-deep" aria-hidden="true" />
            <span>{SITE.email}</span>
          </a>
          <div className="hidden items-center gap-1.5 md:flex">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-amber" aria-hidden="true" />
            <span>Free strategy consultation available</span>
          </div>
        </div>
      </div>
      <div className="px-3 pt-2 sm:px-5 sm:pt-3">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-3 py-2 pl-4 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-line bg-white/90 shadow-nav backdrop-blur-xl'
            : 'border-line bg-white/75 backdrop-blur-md'
        }`}
      >
        <Link to="/" className="flex-none" aria-label="Arbivana home">
          <img src={logo} alt="Arbivana" className="h-8 w-auto sm:h-9" width="166" height="36" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = isActive(item, pathname)
            const pill = active && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-full border border-coral/30 bg-coral/10"
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
              />
            )
            const cls = `relative isolate inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              active ? 'text-coral-deep' : 'text-body hover:text-strong'
            }`

            if (item.name === 'Services') {
              return (
                <li key={item.name} className="relative" onMouseEnter={openServices} onMouseLeave={closeServicesSoon}>
                  <button
                    type="button"
                    className={cls}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    {pill}
                    Services
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full z-50 mt-3 w-[22rem] -translate-x-1/2 rounded-3xl border border-line bg-surface p-2 shadow-2xl"
                      >
                        <Link
                          to="/service"
                          className="flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-semibold text-strong hover:bg-surface-sunk"
                        >
                          All services
                          <ArrowRight className="h-4 w-4 text-coral-deep" aria-hidden="true" />
                        </Link>
                        <div className="my-1 h-px bg-line" />
                        {NAV_SERVICES.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/service/${s.slug}`}
                            className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-body transition hover:bg-surface-sunk hover:text-strong"
                          >
                            <s.icon className="h-4 w-4 flex-none text-amber-deep group-hover:text-coral-deep" aria-hidden="true" />
                            {s.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            }

            return (
              <li key={item.name}>
                <Link to={item.href} className={cls} aria-current={active ? 'page' : undefined}>
                  {pill}
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/quote" className="btn btn-primary hidden !px-5 !py-2.5 md:inline-flex">
            Get Quote
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-strong transition hover:border-coral/60 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-h-[calc(100vh-8rem)] max-w-6xl overflow-y-auto rounded-3xl border border-line bg-surface p-3 shadow-2xl md:hidden"
          >
            <ul className="space-y-1">
              {NAV.map((item) => {
                const active = isActive(item, pathname)
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition ${
                        active ? 'bg-coral/10 text-coral-deep' : 'text-body hover:bg-surface-sunk'
                      }`}
                    >
                      {item.name}
                      <ArrowRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </Link>
                    {item.name === 'Services' && (
                      <ul className="mb-1 ml-4 mt-1 space-y-0.5 border-l border-line pl-3">
                        {NAV_SERVICES.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/service/${s.slug}`}
                              className="block rounded-xl px-3 py-2 text-sm text-muted hover:bg-surface-sunk hover:text-strong"
                            >
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
            <Link to="/quote" className="btn btn-primary mt-3 w-full">
              Get Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </header>
  )
}

export default Header
