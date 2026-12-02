import AnimatedSection from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import { Container } from '../components/ui'
import { SITE } from '../data/site'

const SECTIONS = [
  {
    title: 'Information We Collect',
    paragraphs: [
      'At Arbivana, we collect information you provide directly to us (for example when you request a quote, subscribe, or contact support). This can include your name, company, email, phone, website URL, budget range and project details you share. We also collect certain data automatically such as device information, IP address, pages visited and interactions with our site.',
    ],
  },
  {
    title: 'How We Use Your Information',
    paragraphs: ['We use the information we collect to:'],
    list: [
      'Provide, maintain, and improve our services',
      'Process transactions and send related information',
      'Send technical notices, updates, and support messages',
      'Respond to your comments and questions',
      'Monitor and analyze trends and usage',
      'Run digital marketing campaigns (paid media, email) with your consent',
      'Measure conversions and attribute revenue to campaigns',
    ],
  },
  {
    title: 'Information Sharing',
    paragraphs: [
      'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information in certain limited circumstances, such as with service providers who assist us in operating our website or conducting our business.',
    ],
  },
  {
    title: 'Cookies, Pixels and Analytics',
    paragraphs: [
      'We use cookies and similar technologies (including pixels and tags) to operate the site, remember preferences and understand performance. We also use analytics tools (e.g., Google Analytics 4) to measure usage, and advertising platforms (e.g., Google/Meta/LinkedIn) to run campaigns and measure conversions.',
    ],
    list: [
      'You can control cookies via your browser settings.',
      'We may use server-side tagging or third-party platforms for more accurate attribution.',
      'Data is aggregated and not used to identify you personally unless you submit forms.',
    ],
  },
  {
    title: 'Affiliate Links and Monetisation',
    paragraphs: [
      'Some pages may contain affiliate links or promotional offers. If you click an affiliate link and make a purchase, we may receive a commission at no additional cost to you. We only recommend tools or services we believe can provide value.',
    ],
  },
  {
    title: 'Data Security',
    paragraphs: [
      'We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.',
    ],
  },
  {
    title: 'Your Choices',
    paragraphs: ['You can opt-out of marketing communications at any time and request access, correction or deletion of your data, subject to applicable law.'],
  },
  {
    title: 'Legal Basis',
    paragraphs: ['We process personal data based on consent, contract performance, legitimate interests and/or legal obligations, depending on the context.'],
  },
  {
    title: 'Changes to This Policy',
    paragraphs: [
      'We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.',
    ],
  },
]

const PrivacyPolicy = () => (
  <>
    <PageHero eyebrow="Legal" title="Privacy" accentWord="Policy">
      Last updated: {new Date().toLocaleDateString()}
    </PageHero>

    <section className="pb-20 sm:pb-28">
      <Container className="max-w-4xl">
        <div className="space-y-4">
          {SECTIONS.map((s, i) => (
            <AnimatedSection key={s.title} delay={0.03}>
              <article className="rounded-3xl border border-line bg-surface shadow-card p-6 sm:p-8">
                <h2 className="flex items-center gap-4 font-display text-xl font-bold text-strong sm:text-2xl">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-gradient-to-br from-coral to-amber font-sans text-sm font-bold text-strong">
                    {i + 1}
                  </span>
                  {s.title}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-sm leading-relaxed text-body sm:text-base">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2 text-sm text-body sm:text-base">
                    {s.list.map((l) => (
                      <li key={l} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-coral" aria-hidden="true" />
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </AnimatedSection>
          ))}

          <AnimatedSection>
            <article className="rounded-3xl border border-coral/30 bg-coral/[0.05] p-6 sm:p-8">
              <h2 className="flex items-center gap-4 font-display text-xl font-bold text-strong sm:text-2xl">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-gradient-to-br from-coral to-amber font-sans text-sm font-bold text-strong">
                  {SECTIONS.length + 1}
                </span>
                Contact Us
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">If you have any questions about this privacy policy, please contact us at:</p>
              <div className="mt-4 rounded-2xl border border-line bg-surface shadow-card p-5 text-sm leading-relaxed text-body sm:text-base">
                <p>
                  <strong className="text-strong">Email:</strong>{' '}
                  <a className="text-coral-deep hover:underline" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </p>
                <p className="mt-1">
                  <strong className="text-strong">Address:</strong> {SITE.addressOneLine}
                </p>
              </div>
            </article>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  </>
)

export default PrivacyPolicy
