import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import HeroArt from '../components/HeroArt'
import Testimonials from '../components/Testimonials'
import { Button, Container, GlowCard, IconBadge, Photo, SectionHeading } from '../components/ui'
import { HOME_SERVICES, HOME_STATS, HOME_TESTIMONIALS, PROCESS_HOME, REVENUE_ENGINE, TRUST, WHY_CHOOSE_HOME } from '../data/site'
import { track } from '../utils/tracking'

// Interactive "Complete Revenue Engine" explorer. The bars are decorative index values (cost = 100), labelled illustrative.
const RevenueEngine = () => {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const item = REVENUE_ENGINE[active]
  const Icon = item.icon
  const spread = item.revenue - item.cost

  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-8">
      <div role="tablist" aria-label="Revenue engine" className="flex flex-wrap gap-2">
        {REVENUE_ENGINE.map((x, i) => (
          <button
            key={x.title}
            role="tab"
            id={`engine-tab-${i}`}
            aria-selected={active === i}
            aria-controls="engine-panel"
            type="button"
            onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition duration-200 ${
              active === i ? 'border-coral-deep bg-coral-deep text-white' : 'border-line-strong text-body hover:border-coral/60 hover:text-coral-deep'
            }`}
          >
            {x.title}
          </button>
        ))}
      </div>

      <div id="engine-panel" role="tabpanel" aria-labelledby={`engine-tab-${active}`} className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <IconBadge icon={Icon} accent="coral" size="lg" />
          <h3 className="mt-5 font-display text-2xl font-bold text-strong">{item.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-body">{item.description}</p>
          <div className="relative mt-6 h-40 overflow-hidden rounded-2xl border border-line sm:h-48">
            <Photo key={item.image} src={item.image} alt={item.title} initial={item.title} className="h-full w-full object-cover" width="300" height="200" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent" aria-hidden="true" />
          </div>
        </div>

        <div className="space-y-5 self-center">
          {[
            { label: 'Cost', value: item.cost, bar: 'bg-muted' },
            { label: 'Revenue', value: item.revenue, bar: 'bg-gradient-to-r from-coral to-amber' },
          ].map((row) => (
            <div key={row.label}>
              <div className="mb-2 flex justify-between font-mono text-xs uppercase tracking-wider text-muted">
                <span>{row.label}</span>
                <span className="text-strong">{row.value}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-surface-alt">
                <motion.div
                  className={`h-full rounded-full ${row.bar}`}
                  initial={false}
                  animate={{ width: `${(row.value / 150) * 100}%` }}
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }}
                />
              </div>
            </div>
          ))}
          <div className="rounded-2xl border border-line bg-surface-alt p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Spread (index points)</p>
            <p className="font-display text-4xl font-extrabold text-coral-deep">+{spread}</p>
          </div>
        </div>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted">Illustrative demo data on an index where cost = 100. Decorative only, not client results.</p>
    </div>
  )
}

const Home = () => (
  <>
    {/* Hero */}
    <section className="relative isolate overflow-hidden pb-16 pt-40 sm:pb-24 sm:pt-48">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute -left-40 top-0 -z-10 h-[520px] w-[520px] rounded-full bg-coral/15 blur-[140px]" aria-hidden="true" />
      <div className="absolute -right-32 top-40 -z-10 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-rose/15 to-amber/10 blur-[140px]" aria-hidden="true" />

      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <AnimatedSection distance={16}>
            <p className="chip mb-6">
              <Sparkles className="h-3.5 w-3.5 text-coral-deep" aria-hidden="true" />
              Digital Marketing &amp; Revenue Growth Experts
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-strong sm:text-6xl lg:text-[4.6rem]">
              Scale <span className="text-gradient">Revenue</span>
              <br /> With Performance Marketing
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              Search Arbitrage, Social Media, Digital Marketing and Monetisation — executed by experts, measured daily, and optimized for ROAS, CPA and LTV.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.24}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/contact" arrow onClick={() => track('cta_click', { location: 'home_hero_primary' })}>
                Get Free Growth Audit
              </Button>
              <Button to="/service" variant="ghost">
                Explore Services
              </Button>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.32}>
            <ul className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
              {HOME_STATS.map((s) => (
                <li key={s.label}>
                  <p className="font-display text-2xl font-bold text-strong md:text-3xl">{s.number}</p>
                  <p className="mt-1 text-xs text-muted">{s.label}</p>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.2} distance={0}>
          <HeroArt />
        </AnimatedSection>
      </Container>
    </section>

    {/* Trust strip */}
    <section aria-label="Trust" className="border-y border-line bg-surface-alt">
      <Container className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-sm text-body">
        {TRUST.map((t, i) => (
          <div key={t.text} className="flex items-center gap-2">
            <t.icon className={`h-4 w-4 ${i % 2 ? 'text-amber-deep' : 'text-coral-deep'}`} aria-hidden="true" />
            {t.text}
          </div>
        ))}
      </Container>
    </section>

    {/* Services */}
    <section className="py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            eyebrow="What We Do"
            title={
              <>
                Complete <span className="text-gradient">Growth Engine</span>
              </>
            }
          >
            From traffic acquisition to revenue optimization — we build the complete digital marketing and monetization system that scales your business.
          </SectionHeading>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-12">
          <AdBanner
            title="Sponsored"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
            href="/offer"
            onClick={() => track('ad_click', { location: 'home_top_ad' })}
          />
        </AnimatedSection>

        <div className="mt-8 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
          {HOME_SERVICES.map((s, i) => (
            <AnimatedSection key={s.title} delay={0.05 * i} className={s.span}>
              <GlowCard accent={s.accent} className="flex h-full flex-col">
                <div className="relative h-40 overflow-hidden">
                  <Photo src={s.image} alt={s.title} initial={s.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" width="400" height="300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/40 via-transparent to-transparent" aria-hidden="true" />
                  <div className="absolute bottom-3 left-4">
                    <IconBadge icon={s.icon} accent={s.accent} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-strong">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{s.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-body">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <CheckCircle className={`h-4 w-4 flex-none ${s.accent === 'amber' ? 'text-amber-deep' : 'text-coral-deep'}`} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={s.link} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-coral-deep hover:underline">
                    Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    {/* Why choose */}
    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            title={
              <>
                Why Choose <span className="text-gradient">Arbivana?</span>
              </>
            }
          >
            We combine technical expertise with creative vision to deliver exceptional results that drive real business growth.
          </SectionHeading>
        </AnimatedSection>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {WHY_CHOOSE_HOME.map((w, i) => (
            <AnimatedSection key={w.title} delay={0.07 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-7 text-center sm:p-8">
                <div className="flex justify-center">
                  <IconBadge icon={w.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-strong">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-body">{w.desc}</p>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    {/* Process */}
    <section className="py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            title={
              <>
                Our <span className="text-gradient">Proven Process</span>
              </>
            }
          >
            A systematic approach to digital marketing success that has generated millions in revenue for our clients.
          </SectionHeading>
        </AnimatedSection>
        <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-coral/60 via-rose/40 to-amber/50 md:block" aria-hidden="true" />
          {PROCESS_HOME.map((p, i) => (
            <AnimatedSection as="li" key={p.step} delay={0.07 * i} className="relative">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-line-strong bg-surface text-coral-deep">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-5 font-mono text-xs text-muted">{p.step}</p>
              <h3 className="mt-1 font-display text-xl font-bold text-strong">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{p.text}</p>
            </AnimatedSection>
          ))}
        </ol>
      </Container>
    </section>

    {/* Revenue engine */}
    <section className="border-t border-line py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            title={
              <>
                Complete <span className="text-gradient">Revenue Engine</span>
              </>
            }
          >
            Our end-to-end system turns traffic into profit using paid media, SEO, CRO, affiliates and accurate analytics.
          </SectionHeading>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="mt-12">
          <RevenueEngine />
        </AnimatedSection>
      </Container>
    </section>

    <Testimonials items={HOME_TESTIMONIALS} />

    <CTASection
      heading="Ready to Scale Your Revenue?"
      sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
      primary={{ to: '/contact', label: 'Get Free Audit' }}
      secondary={{ to: '/service', label: 'View Services' }}
      onPrimaryClick={() => track('cta_click', { location: 'home_bottom_cta' })}
    />
  </>
)

export default Home
