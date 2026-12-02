import { Clock, Mail, MapPin } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import FAQ from '../components/FAQ'
import PageHero from '../components/PageHero'
import QuoteForm from '../components/QuoteForm'
import { Container, GlowCard, IconBadge } from '../components/ui'
import { SITE } from '../data/site'

const fields = [
  { name: 'name', label: 'Name', required: true, placeholder: 'Your full name' },
  { name: 'email', label: 'Email', type: 'email', kind: 'email', required: true, placeholder: 'you@company.com' },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Your phone number' },
  { name: 'company', label: 'Company', placeholder: 'Your company name' },
  {
    name: 'service',
    label: 'Service Interested In',
    as: 'select',
    full: true,
    emptyLabel: 'Select a service',
    options: [
      'Web Development',
      'Mobile App Development',
      'Game Development',
      'UI/UX Design',
      'Custom Software',
      'Cloud Solutions',
      'Cybersecurity',
      'Digital Transformation',
    ],
  },
  { name: 'message', label: 'Message', as: 'textarea', required: true, full: true, placeholder: 'Tell us about your project...' },
]

const FAQS = [
  {
    q: 'How long does a typical project take?',
    a: 'Project timelines vary depending on complexity and scope. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the planning phase.',
  },
  {
    q: 'Do you provide ongoing support?',
    a: 'Yes, we offer comprehensive maintenance and support packages to keep your solution running smoothly and up-to-date with the latest technologies.',
  },
  {
    q: 'What technologies do you use?',
    a: 'We use modern, industry-standard technologies including React, Node.js, Python, AWS, and more. We choose the best technology stack for each specific project.',
  },
]

const Contact = () => (
  <>
    <PageHero eyebrow="Let's talk" title="Contact" accentWord="Us">
      Ready to start your next project? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
    </PageHero>

    <section className="pb-20 sm:pb-28">
      <Container className="grid gap-8 lg:grid-cols-2">
        <AnimatedSection>
          <div className="rounded-3xl border border-line bg-surface shadow-card p-5 sm:p-8">
            <h2 className="mb-6 font-display text-2xl font-bold text-strong">Send Us a Message</h2>
            <QuoteForm formId="contact" fields={fields} submitLabel="Send Message" successTitle="Message is ready" bare />
          </div>
        </AnimatedSection>

        <div className="space-y-6">
          <AnimatedSection delay={0.08}>
            <h2 className="mb-6 font-display text-2xl font-bold text-strong">Find Us</h2>
            <div className="overflow-hidden rounded-3xl border border-line">
              <div className="relative h-0 pb-[56.25%]">
                <iframe
                  title="Arbivana Location"
                  src={SITE.mapsEmbed}
                  className="absolute left-0 top-0 h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.12}>
            <GlowCard accent="coral" className="flex items-start gap-4 p-6">
              <IconBadge icon={Mail} accent="coral" />
              <div>
                <h3 className="font-display text-base font-bold text-strong">Email</h3>
                <a href={`mailto:${SITE.email}`} className="mt-1 block text-body transition hover:text-coral-deep">
                  {SITE.email}
                </a>
                <p className="mt-1 text-sm text-muted">Send us an email anytime</p>
              </div>
            </GlowCard>
          </AnimatedSection>

          <AnimatedSection delay={0.16}>
            <GlowCard accent="amber" className="flex items-start gap-4 p-6">
              <IconBadge icon={MapPin} accent="amber" />
              <div>
                <h3 className="font-display text-base font-bold text-strong">Address</h3>
                <p className="mt-1 text-body">
                  {SITE.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </p>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm text-muted hover:text-amber-deep hover:underline">
                  Visit our office
                </a>
              </div>
            </GlowCard>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <GlowCard accent="coral" className="flex items-start gap-4 p-6">
              <IconBadge icon={Clock} accent="coral" />
              <div>
                <h3 className="font-display text-base font-bold text-strong">Business Hours</h3>
                <dl className="mt-1 space-y-1 text-sm text-body">
                  {SITE.hours.map((h) => (
                    <div key={h.day} className="flex flex-wrap gap-x-2">
                      <dt className="text-body">{h.day}:</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-1 text-sm text-muted">We&apos;re here to help</p>
              </div>
            </GlowCard>
          </AnimatedSection>

          <AnimatedSection delay={0.24}>
            <div className="rounded-2xl border border-line bg-surface shadow-card p-6">
              <h3 className="font-display text-base font-bold text-strong">Quick Response</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                We typically respond to all inquiries within 24 hours. For urgent matters, please email us directly.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.28}>
            <div className="rounded-2xl border border-line bg-surface shadow-card p-6">
              <h3 className="font-display text-base font-bold text-strong">Free Consultation</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Schedule a free 30-minute consultation to discuss your project requirements and get expert advice.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>

    <section className="border-t border-line bg-surface-alt py-20 sm:py-28">
      <Container className="max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-10 text-center font-display text-3xl font-bold text-strong md:text-4xl">Frequently Asked Questions</h2>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <FAQ items={FAQS} />
        </AnimatedSection>
      </Container>
    </section>
  </>
)

export default Contact
