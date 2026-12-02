import { useId, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import { Button, Container, GlowCard, IconBadge, Photo, SectionHeading } from '../components/ui'
import { SERVICE_PAGES } from '../data/servicePages'
import { track } from '../utils/tracking'
import NotFound from './NotFound'

const Bullets = ({ items, tone = 'coral' }) => (
  <ul className="space-y-2.5 text-sm text-body">
    {items.map((b) => (
      <li key={b} className="flex items-start gap-2.5">
        <Check className={`mt-0.5 h-4 w-4 flex-none ${tone === 'amber' ? 'text-amber-deep' : 'text-coral-deep'}`} aria-hidden="true" />
        <span className="leading-relaxed">{b}</span>
      </li>
    ))}
  </ul>
)

const Intro = ({ block, slug }) => (
  <section className="pb-16 sm:pb-24">
    <Container className="grid items-center gap-10 md:grid-cols-2">
      <AnimatedSection>
        <div className="relative overflow-hidden rounded-3xl border border-line">
          <Photo src={block.image.src} alt={block.image.alt} initial={block.image.alt} className="aspect-[3/2] w-full object-cover" width="1200" height="800" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent" aria-hidden="true" />
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="space-y-4 text-base leading-relaxed text-body sm:text-lg">
          {block.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8">
          <Button to={block.cta.to} arrow onClick={() => track('cta_click', { location: `service_${slug}_intro` })}>
            {block.cta.label}
          </Button>
        </div>
      </AnimatedSection>
    </Container>
  </section>
)

// One tab at a time. A tab holds either a single detail card (title, desc, bullets, image) or a grid of cards.
const Tabs = ({ block }) => {
  const [idx, setIdx] = useState(0)
  const base = useId()
  const tab = block.tabs[idx]
  return (
    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
      <Container>
        {block.heading && (
          <AnimatedSection>
            <SectionHeading title={block.heading}>{block.sub}</SectionHeading>
          </AnimatedSection>
        )}
        <AnimatedSection delay={0.08} className={block.heading ? 'mt-10' : ''}>
          <div role="tablist" aria-label={block.heading || 'Service areas'} className="flex flex-wrap gap-2">
            {block.tabs.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                id={`${base}-tab-${i}`}
                aria-selected={idx === i}
                aria-controls={`${base}-panel`}
                onClick={() => setIdx(i)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-200 ${
                  idx === i ? 'border-coral-deep bg-coral-deep text-white' : 'border-line-strong text-body hover:border-coral/60 hover:text-coral-deep'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${idx}`} className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {tab.cards ? (
                  <>
                    <h3 className="font-display text-2xl font-bold text-strong sm:text-3xl">{tab.heading}</h3>
                    {tab.sub && <p className="mt-2 max-w-3xl text-base leading-relaxed text-body">{tab.sub}</p>}
                    <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {tab.cards.map((c, i) => (
                        <GlowCard key={c.title} accent={i % 2 ? 'amber' : 'coral'} className="h-full p-6 sm:p-7">
                          <h4 className="font-display text-xl font-bold text-strong">{c.title}</h4>
                          {c.desc && <p className="mt-2 text-sm leading-relaxed text-body">{c.desc}</p>}
                          <div className="mt-4">
                            <Bullets items={c.bullets} tone={i % 2 ? 'amber' : 'coral'} />
                          </div>
                        </GlowCard>
                      ))}
                    </div>
                  </>
                ) : (
                  <GlowCard accent="coral" className={`grid gap-8 p-6 sm:p-9 ${tab.image ? 'lg:grid-cols-[1fr_1.1fr]' : ''}`}>
                    {tab.image && (
                      <div className="overflow-hidden rounded-2xl border border-line">
                        <Photo src={tab.image} alt={tab.title} initial={tab.title} className="h-full min-h-[14rem] w-full object-cover" width="1200" height="800" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-2xl font-bold text-strong sm:text-3xl">{tab.title}</h3>
                      {tab.desc && <p className="mt-3 text-base leading-relaxed text-body">{tab.desc}</p>}
                      <div className="mt-6">
                        <Bullets items={tab.bullets} />
                      </div>
                    </div>
                  </GlowCard>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  )
}

const CardGrid = ({ block }) => (
  <section className="py-16 sm:py-24">
    <Container>
      {block.heading && (
        <AnimatedSection>
          <SectionHeading title={block.heading}>{block.sub}</SectionHeading>
        </AnimatedSection>
      )}
      <div className={`${block.heading ? 'mt-10' : ''} grid gap-4 sm:grid-cols-2 ${block.cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {block.cards.map((c, i) => (
          <AnimatedSection key={c.title} delay={0.06 * i}>
            <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full">
              <div className="relative h-40 overflow-hidden">
                <Photo src={c.image} alt={c.title} initial={c.title} className="h-full w-full object-cover" width="800" height="400" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent" aria-hidden="true" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-strong">{c.title}</h3>
                {c.text && <p className="mt-2 text-sm leading-relaxed text-body">{c.text}</p>}
                {c.bullets && (
                  <div className="mt-4">
                    <Bullets items={c.bullets} tone={i % 2 ? 'amber' : 'coral'} />
                  </div>
                )}
              </div>
            </GlowCard>
          </AnimatedSection>
        ))}
      </div>
    </Container>
  </section>
)

const Overview = ({ block }) => (
  <section className="pb-16 sm:pb-24">
    <Container className="grid gap-4 md:grid-cols-3">
      {block.cards.map((c, i) => (
        <AnimatedSection key={c.title} delay={0.07 * i}>
          <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-6 sm:p-8">
            <IconBadge icon={c.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
            <h3 className="mt-6 font-display text-xl font-bold text-strong">{c.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-body">{c.desc}</p>
          </GlowCard>
        </AnimatedSection>
      ))}
    </Container>
  </section>
)

const Features = ({ block }) => (
  <section className="py-16 sm:py-24">
    <Container>
      {block.heading && (
        <AnimatedSection>
          <SectionHeading title={block.heading}>{block.sub}</SectionHeading>
        </AnimatedSection>
      )}
      <div className={`${block.heading ? 'mt-10' : ''} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
        {block.items.map((x, i) => (
          <AnimatedSection key={x.title} delay={0.06 * i}>
            <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-6 text-center">
              {x.text ? (
                <>
                  <h3 className="font-display text-xl font-bold text-strong">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{x.text}</p>
                </>
              ) : (
                <p className="flex items-center justify-center gap-2.5 font-display text-lg font-semibold text-strong">
                  <Check className={`h-4 w-4 flex-none ${i % 2 ? 'text-amber-deep' : 'text-coral-deep'}`} aria-hidden="true" />
                  {x.title}
                </p>
              )}
            </GlowCard>
          </AnimatedSection>
        ))}
      </div>
    </Container>
  </section>
)

export default function ServiceDetail() {
  const { slug } = useParams()
  const page = SERVICE_PAGES[slug]
  if (!page) return <NotFound title="Service not found" backTo={{ to: '/service', label: 'Back to Services' }} />

  const Icon = page.icon
  const endsWithCta = page.blocks[page.blocks.length - 1].type === 'cta'

  return (
    <>
      <section className="relative isolate overflow-hidden pb-14 pt-40 sm:pb-20 sm:pt-48">
        <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="absolute -left-24 -top-20 -z-10 h-[420px] w-[420px] rounded-full bg-coral/20 blur-[120px]" aria-hidden="true" />
        <div className="absolute -right-24 top-20 -z-10 h-[360px] w-[360px] rounded-full bg-amber/10 blur-[120px]" aria-hidden="true" />
        <Container className={page.heroImage ? 'grid items-center gap-10 lg:grid-cols-2' : ''}>
          <div>
            <AnimatedSection distance={12}>
              <Link to="/service" className="inline-flex items-center gap-2 text-sm text-body transition hover:text-coral-deep">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Services
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={0.06}>
              <div className="mt-6 flex items-center gap-4">
                <IconBadge icon={Icon} accent="coral" size="lg" />
                <p className="eyebrow">{page.badge}</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.12}>
              <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-strong sm:text-6xl">{page.title}</h1>
              {page.tagline && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body sm:text-xl">{page.tagline}</p>}
            </AnimatedSection>
            {page.heroCta && (
              <AnimatedSection delay={0.2}>
                <div className="mt-8">
                  <Button to={page.heroCta.to} arrow onClick={() => track('cta_click', { location: `service_${slug}_hero` })}>
                    {page.heroCta.label}
                  </Button>
                </div>
              </AnimatedSection>
            )}
          </div>
          {page.heroImage && (
            <AnimatedSection delay={0.2}>
              <div className="relative overflow-hidden rounded-3xl border border-line shadow-2xl">
                <Photo
                  src={page.heroImage.src}
                  alt={page.heroImage.alt}
                  initial={page.title}
                  className="h-64 w-full object-cover sm:h-80"
                  width="1200"
                  height="640"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent" aria-hidden="true" />
              </div>
            </AnimatedSection>
          )}
        </Container>
      </section>

      {page.blocks.map((block, i) => {
        switch (block.type) {
          case 'intro':
            return <Intro key={i} block={block} slug={slug} />
          case 'tabs':
            return <Tabs key={`${slug}-${i}`} block={block} />
          case 'cardGrid':
            return <CardGrid key={i} block={block} />
          case 'overview':
            return <Overview key={i} block={block} />
          case 'features':
            return <Features key={i} block={block} />
          case 'cta':
            return (
              <CTASection
                key={i}
                heading={block.heading}
                sub={block.sub}
                primary={{ to: block.to, label: block.label }}
                secondary={null}
                onPrimaryClick={() => track('cta_click', { location: `service_${slug}_bottom` })}
              />
            )
          default:
            return null
        }
      })}

      {!endsWithCta && (
        <CTASection
          heading="Ready to Scale Your Revenue?"
          sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
          primary={{ to: '/contact', label: 'Get Free Audit' }}
          secondary={{ to: '/service', label: 'View Services' }}
          onPrimaryClick={() => track('cta_click', { location: `service_${slug}_bottom` })}
        />
      )}
    </>
  )
}
