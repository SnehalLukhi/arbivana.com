import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Briefcase, CheckCircle, ChevronDown, Clock, MapPin } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import { Container, GlowCard, IconBadge, SectionHeading } from '../components/ui'
import { CAREER_BENEFITS, HIRING_STEPS, JOBS } from '../data/site'
import { track } from '../utils/tracking'

const Role = ({ job, open, onToggle, index }) => {
  const reduce = useReducedMotion()
  const panelId = `role-panel-${index}`
  const btnId = `role-btn-${index}`
  const Icon = job.icon
  return (
    <div className={`rounded-3xl border transition-colors duration-300 ${open ? 'border-coral/40 bg-surface-alt' : 'border-line bg-surface-alt hover:border-line-strong'}`}>
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-7"
        >
          <span className="flex items-start gap-4">
            <IconBadge icon={Icon} accent={index % 2 ? 'amber' : 'coral'} />
            <span>
              <span className="block font-display text-xl font-bold text-strong sm:text-2xl">{job.title}</span>
              <span className="mt-1 block text-sm font-medium text-coral-deep">{job.department}</span>
              <span className="mt-3 flex flex-wrap gap-2">
                <span className="chip">
                  <MapPin className="h-3.5 w-3.5 text-coral-deep" aria-hidden="true" />
                  {job.location}
                </span>
                <span className="chip">
                  <Briefcase className="h-3.5 w-3.5 text-amber-deep" aria-hidden="true" />
                  {job.type}
                </span>
                <span className="chip">
                  <Clock className="h-3.5 w-3.5 text-coral-deep" aria-hidden="true" />
                  {job.experience}
                </span>
              </span>
            </span>
          </span>
          <ChevronDown className={`mt-1 h-5 w-5 flex-none text-muted transition-transform duration-300 ${open ? 'rotate-180 text-coral-deep' : ''}`} aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 sm:px-7 sm:pb-8">
              <p className="max-w-3xl text-sm leading-relaxed text-body sm:text-base">{job.description}</p>
              <p className="eyebrow mb-3 mt-6">Requirements:</p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {job.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-body">
                    <CheckCircle className="mt-0.5 h-4 w-4 flex-none text-coral-deep" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/career/apply"
                  state={{ role: job.title }}
                  onClick={() => track('apply_quick_click', { role: job.title })}
                  className="btn btn-primary"
                >
                  Quick Apply
                </Link>
                <Link
                  to="/career/apply"
                  state={{ role: job.title }}
                  onClick={() => track('apply_full_click', { role: job.title })}
                  className="btn btn-ghost"
                >
                  Full Application
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const Career = () => {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <>
      <PageHero eyebrow="We're hiring" title="Join Our Growth & Monetisation" accentWord="Team">
        Help brands acquire users, increase conversions, and scale revenue through paid media, SEO, CRO, and partnerships.
      </PageHero>

      <section className="pb-20 sm:pb-28">
        <Container>
          <AnimatedSection>
            <SectionHeading align="center" title="Why Work at Arbivana?">
              Own outcomes, not tickets. We reward experiments that move the needle on revenue and customer lifetime value.
            </SectionHeading>
          </AnimatedSection>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {CAREER_BENEFITS.map((b, i) => (
              <AnimatedSection key={b.title} delay={0.06 * i}>
                <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-7 text-center">
                  <div className="flex justify-center">
                    <IconBadge icon={b.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-strong">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{b.description}</p>
                </GlowCard>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading align="center" title="Open Roles">
              We hire builders who think in experiments, unit economics, and growth loops.
            </SectionHeading>
          </AnimatedSection>
          <div className="mt-10 space-y-3">
            {JOBS.map((job, i) => (
              <AnimatedSection key={job.title} delay={0.04 * i}>
                <Role job={job} index={i} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} />
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading align="center" title="Our Hiring Process">
              Simple, transparent, and fast. Here&apos;s how we collaborate from the first chat to joining.
            </SectionHeading>
          </AnimatedSection>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {HIRING_STEPS.map((h, i) => (
              <AnimatedSection as="li" key={h.title} delay={0.06 * i}>
                <div className="h-full rounded-3xl border border-line bg-surface shadow-card p-7 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-coral to-amber font-display text-lg font-extrabold text-strong">
                    {h.step}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-strong">{h.title}</h3>
                  <p className="mt-2 text-sm text-body">{h.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </ol>
        </Container>
      </section>

      <CTASection heading="Don't see your role?" sub="Send your resume and portfolio. We'll reach out when there's a fit." onPrimaryClick={() => track('cta_click', { location: 'career_bottom_cta' })} />
    </>
  )
}

export default Career
