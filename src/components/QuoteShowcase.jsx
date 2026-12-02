import { CheckCircle, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import CTASection from './CTASection'
import PageHero from './PageHero'
import QuoteForm from './QuoteForm'
import { Container, GlowCard, IconBadge, SectionHeading } from './ui'

// Shared layout for the three service quote pages: hero with stat tiles, showcase cards,
// optional framework cards, the quote form, "why choose" cards and a closing CTA.
const QuoteShowcase = ({ hero, showcase, framework, form, why, cta }) => (
  <>
    <PageHero eyebrow={hero.eyebrow} title={hero.title} accentWord={hero.accentWord} titleEnd={hero.titleEnd} align="center">
      {hero.text}
    </PageHero>

    <section className="-mt-4 pb-16 sm:pb-20">
      <Container>
        <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
          {hero.stats.map((s, i) => (
            <AnimatedSection as="li" key={s.label} delay={0.06 * i}>
              <div className="h-full rounded-2xl border border-line bg-surface shadow-card p-5 text-center">
                <div className={`mb-2 flex justify-center ${i % 2 ? 'text-amber-deep' : 'text-coral-deep'}`}>
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="font-display text-2xl font-bold text-strong">{s.value}</p>
                <p className="mt-1 text-xs text-body">{s.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </ul>
      </Container>
    </section>

    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading align="center" title={showcase.heading}>
            {showcase.sub}
          </SectionHeading>
        </AnimatedSection>
        <div className={`mt-12 grid gap-4 md:grid-cols-2 ${showcase.cols === 2 ? '' : 'lg:grid-cols-3'}`}>
          {showcase.items.map((p, i) => (
            <AnimatedSection key={p.name} delay={0.06 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="flex h-full flex-col p-7">
                <div className={`absolute inset-x-0 top-0 !z-0 h-1.5 bg-gradient-to-r ${i % 2 ? 'from-amber to-coral' : 'from-coral to-amber'}`} aria-hidden="true" />
                <div className="flex items-start gap-4">
                  <IconBadge icon={p.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-strong">{p.name}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-body">{p.description}</p>
                    {p.revenue && (
                      <span className="mt-2 inline-block rounded-full border border-amber/30 bg-amber/10 px-2.5 py-1 text-xs font-semibold text-amber-deep">{p.revenue}</span>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="mb-2.5 text-sm font-semibold text-strong">{p.featuresLabel}</h4>
                  <ul className="space-y-1.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-body">
                        <CheckCircle className="mt-0.5 h-4 w-4 flex-none text-coral-deep" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-2xl border border-line bg-surface shadow-card p-4">
                  <h4 className="mb-2 text-sm font-semibold text-strong">{p.benefitsLabel}</h4>
                  <div className="flex flex-wrap gap-2">
                    {p.benefits.map((b) => (
                      <span key={b} className="chip">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {p.stats && (
                  <div className="mt-4 rounded-2xl border border-line bg-surface-alt p-4">
                    <h4 className="mb-2 text-sm font-semibold text-strong">Our Track Record:</h4>
                    <ul className="space-y-1 text-sm text-body">
                      {p.stats.map((s) => (
                        <li key={s} className="flex items-center gap-2">
                          <Star className="h-3 w-3 flex-none fill-current text-amber-deep" aria-hidden="true" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    {framework && (
      <section className="py-20 sm:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading align="center" title={framework.heading}>
              {framework.sub}
            </SectionHeading>
          </AnimatedSection>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {framework.items.map((f, i) => (
              <AnimatedSection key={f.title} delay={0.06 * i}>
                <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-7 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-strong">{f.title}</h3>
                  <p className="mt-2 text-sm text-body">{f.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {f.features.map((x) => (
                      <li key={x} className="flex items-start gap-2.5 text-sm text-body">
                        <CheckCircle className={`mt-0.5 h-4 w-4 flex-none ${i % 2 ? 'text-amber-deep' : 'text-coral-deep'}`} aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>
    )}

    <section id="quote-form" className={`scroll-mt-28 py-20 sm:py-28 ${framework ? 'border-t border-line bg-surface-alt' : ''}`}>
      <Container className="max-w-4xl">
        <AnimatedSection>
          <SectionHeading align="center" title={form.heading}>
            {form.sub}
          </SectionHeading>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="mt-10">
          <QuoteForm {...form.props} />
        </AnimatedSection>
      </Container>
    </section>

    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading align="center" title={why.heading}>
            {why.sub}
          </SectionHeading>
        </AnimatedSection>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {why.items.map((w, i) => (
            <AnimatedSection key={w.title} delay={0.06 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-6 text-center">
                <div className="flex justify-center">
                  <IconBadge icon={w.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-strong">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{w.description}</p>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    <CTASection heading={cta.heading} sub={cta.sub} primary={cta.primary} secondary={cta.secondary} />
  </>
)

export default QuoteShowcase
