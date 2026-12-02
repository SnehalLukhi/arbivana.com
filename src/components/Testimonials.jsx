import { Quote, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { Container, GlowCard } from './ui'

// Client quotes band. `items`: [{ name, role, company, content, rating }]
const Testimonials = ({ items = [] }) => {
  if (!items.length) return null
  return (
    <section className="relative isolate overflow-hidden border-y border-line bg-surface-alt py-20 sm:py-28">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-[600px] max-w-full -translate-x-1/2 rounded-full bg-gradient-to-r from-coral/15 to-amber/10 blur-[110px]" aria-hidden="true" />
      <Container className="text-center">
        <AnimatedSection>
          <p className="eyebrow mb-4">Client Love</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-strong sm:text-4xl md:text-5xl">What Clients Say</h2>
        </AnimatedSection>
        <div className="mt-12 grid gap-4 text-left md:grid-cols-3">
          {items.map((t, i) => (
            <AnimatedSection key={t.name} delay={0.07 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="relative h-full p-7">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-line-strong" aria-hidden="true" />
                <div className="mb-4 flex" role="img" aria-label={`${t.rating || 5} out of 5 stars`}>
                  {[...Array(t.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current text-amber-deep" aria-hidden="true" />
                  ))}
                </div>
                <p className="mb-6 leading-relaxed text-body">&ldquo;{t.content}&rdquo;</p>
                <div className="flex items-center gap-3 border-t border-line pt-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-coral to-amber text-sm font-bold text-strong">
                    {(t.name || '?').charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-strong">{t.name}</div>
                    <div className="text-xs text-coral-deep">
                      {t.role}
                      {t.company ? `, ${t.company}` : ''}
                    </div>
                  </div>
                </div>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
