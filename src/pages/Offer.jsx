import { Link } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import FAQ from '../components/FAQ'
import PageHero from '../components/PageHero'
import { Button, Container, Photo } from '../components/ui'
import { track } from '../utils/tracking'

const BULLETS = [
  'Audit of current acquisition and analytics (GA4/GTM)',
  'Paid media plan with creative angles and budgets',
  'SEO roadmap: technical fixes, topical map, content briefs',
  'CRO experiments prioritized by projected uplift',
  'Affiliate monetisation setup and partner sourcing',
  'Measurement framework with KPIs and reporting cadence',
]

const TIERS = [
  { name: 'Starter', price: '$1,499/mo', items: ['Account setup', '3 experiments/mo', 'Monthly reporting'] },
  { name: 'Growth', price: '$3,999/mo', items: ['Multi-channel ads', '6 experiments/mo', 'Weekly reporting'], featured: true },
  { name: 'Scale', price: 'Custom', items: ['7-figure budgets', 'Advanced attribution', 'Dedicated squad'] },
]

const OFFER_FAQ = [
  { q: 'How fast can we see results?', a: 'Quick wins typically appear within 2–4 weeks via CRO and creative testing, while SEO compounds over 8–12 weeks.' },
  { q: 'Do you work with existing teams?', a: 'Yes. We can act as your full growth squad or embed with your marketing and engineering teams.' },
  { q: 'How do you measure success?', a: 'We align on north-star KPIs (ROAS, CAC/LTV, revenue per visitor) and build dashboards for transparent reporting.' },
]

const Offer = () => (
  <>
    <PageHero eyebrow="Partner Offer" title="Growth & Monetisation" accentWord="Blueprint">
      A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates.
    </PageHero>

    <section className="pb-20 sm:pb-28">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <AnimatedSection>
          <h2 className="font-display text-2xl font-bold text-strong md:text-3xl">What you get</h2>
          <ul className="mt-6 space-y-3">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-body">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-none text-coral-deep" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button to="/contact" arrow onClick={() => track('cta_click', { location: 'offer_top_cta' })}>
              Get Your Blueprint
            </Button>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-line">
            <Photo
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=700&fit=crop"
              alt="Growth Plan"
              initial="Growth Plan"
              className="aspect-[12/7] w-full object-cover"
              width="1200"
              height="700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent" aria-hidden="true" />
          </div>
        </AnimatedSection>
      </Container>
    </section>

    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
      <Container className="text-center">
        <AnimatedSection>
          <h2 className="font-display text-2xl font-bold text-strong md:text-3xl">Plans</h2>
        </AnimatedSection>
        <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
          {TIERS.map((t, i) => (
            <AnimatedSection key={t.name} delay={0.07 * i}>
              <div
                className={`relative h-full rounded-3xl border p-7 ${
                  t.featured ? 'border-coral/50 bg-gradient-to-b from-coral/[0.10] to-white shadow-tint-coral' : 'border-line bg-surface-alt'
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-coral-deep px-3 py-1 text-xs font-semibold text-white">Most Popular</span>
                )}
                <p className="font-display text-lg font-bold text-strong">{t.name}</p>
                <p className={`mb-5 mt-1 font-display text-3xl font-extrabold ${t.featured ? 'text-gradient' : 'text-coral-deep'}`}>{t.price}</p>
                <ul className="mb-7 space-y-2 text-sm text-body">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-none text-amber-deep" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  onClick={() => track('cta_click', { location: `offer_tier_${t.name}` })}
                  className={`btn ${t.featured ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Choose {t.name}
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    <section className="py-20 sm:py-28">
      <Container className="max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-10 text-center font-display text-2xl font-bold text-strong md:text-3xl">FAQ</h2>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <FAQ items={OFFER_FAQ} />
        </AnimatedSection>
      </Container>
    </section>
  </>
)

export default Offer
