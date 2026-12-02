import { Link } from 'react-router-dom'
import { Award, CheckCircle, Clock, MessageCircle, Shield, TrendingUp, Users } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import { Container, GlowCard, IconBadge, Photo, SectionHeading } from '../components/ui'
import { PROCESS_SERVICES, SERVICES_PAGE } from '../data/site'
import { track } from '../utils/tracking'

const WHY_STATS = [
  { icon: Award, n: '5+', l: 'Years of Experience' },
  { icon: TrendingUp, n: '500+', l: 'Campaigns Managed' },
  { icon: Users, n: '150+', l: 'Happy Clients' },
]

const WHY_POINTS = [
  { icon: Clock, title: 'Fast Results', desc: 'Measurable improvements within 30 days' },
  { icon: MessageCircle, title: '24/7 Support', desc: 'Dedicated support team always available' },
  { icon: Shield, title: 'Data Security', desc: 'GDPR compliant and secure data handling' },
]

const Services = () => (
  <>
    <PageHero eyebrow="Complete Digital Marketing Solutions" title="Our" accentWord="Services">
      Comprehensive digital marketing and monetization services designed to accelerate your growth and maximize your revenue potential.
    </PageHero>

    <section className="pb-20 sm:pb-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            title={
              <>
                Complete <span className="text-gradient">Growth Engine</span>
              </>
            }
          >
            From traffic acquisition to revenue optimization — we provide the complete digital marketing and monetization system that scales your business.
          </SectionHeading>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-12">
          <AdBanner
            title="Sponsored"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
            href="/offer"
            onClick={() => track('ad_click', { location: 'services_top_ad' })}
          />
        </AnimatedSection>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_PAGE.map((s, i) => (
            <AnimatedSection key={s.title} delay={0.05 * (i % 3)}>
              <GlowCard accent={s.accent} className="flex h-full flex-col">
                <div className="relative h-44 overflow-hidden">
                  <Photo src={s.image} alt={s.title} initial={s.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" width="400" height="300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/40 via-transparent to-transparent" aria-hidden="true" />
                  <div className="absolute bottom-3 left-4">
                    <IconBadge icon={s.icon} accent={s.accent} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-bold text-strong">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-body">{s.description}</p>
                  <ul className="mt-5 flex-1 space-y-2 text-sm text-body">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle className={`mt-0.5 h-4 w-4 flex-none ${s.accent === 'amber' ? 'text-amber-deep' : 'text-coral-deep'}`} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-line pt-4">
                    <p className="mb-3 text-sm font-bold text-coral-deep">{s.price}</p>
                    <Link to={s.link} className="btn btn-primary w-full">
                      Learn More
                    </Link>
                  </div>
                </div>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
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
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_SERVICES.map((p, i) => (
            <AnimatedSection as="li" key={p.step} delay={0.06 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="flex h-full items-start gap-5 p-6">
                <div className="flex-none">
                  <IconBadge icon={p.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted">{p.step}</p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-strong">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{p.text}</p>
                </div>
              </GlowCard>
            </AnimatedSection>
          ))}
        </ol>
      </Container>
    </section>

    <section className="py-20 sm:py-28">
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
            Clear KPIs, transparent reporting, and growth experiments that compound your success.
          </SectionHeading>
        </AnimatedSection>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {WHY_STATS.map((w, i) => (
            <AnimatedSection key={w.l} delay={0.07 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-8 text-center">
                <div className="flex justify-center">
                  <IconBadge icon={w.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                </div>
                <p className="mt-5 font-display text-3xl font-extrabold text-gradient">{w.n}</p>
                <p className="mt-1 text-sm font-medium text-body">{w.l}</p>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {WHY_POINTS.map((w, i) => (
            <AnimatedSection key={w.title} delay={0.1 + 0.07 * i}>
              <div className="text-center">
                <div className="flex justify-center">
                  <IconBadge icon={w.icon} accent={i % 2 ? 'amber' : 'coral'} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-strong">{w.title}</h3>
                <p className="mt-2 text-sm text-body">{w.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    <CTASection
      heading="Ready to Scale Your Revenue?"
      sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
      primary={{ to: '/contact', label: 'Get Free Growth Audit' }}
      secondary={{ to: '/quote', label: 'Get Custom Quote' }}
      onPrimaryClick={() => track('cta_click', { location: 'services_bottom_cta' })}
    />
  </>
)

export default Services
