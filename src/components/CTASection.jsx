import { Button, Container } from './ui'
import AnimatedSection from './AnimatedSection'

// Closing call-to-action band used at the foot of most pages.
const CTASection = ({
  heading = 'Ready to grow faster?',
  sub = 'Get a free strategy session and tailored quote.',
  primary = { to: '/contact', label: 'Get Started' },
  secondary = { to: '/service', label: 'See Services' },
  onPrimaryClick,
}) => (
  <section className="py-16 sm:py-24">
    <Container>
      <AnimatedSection>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-surface-alt shadow-card px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="bg-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
          <div className="absolute -left-20 bottom-0 -z-10 h-72 w-72 rounded-full bg-coral/20 blur-[100px]" aria-hidden="true" />
          <div className="absolute -right-16 -top-10 -z-10 h-72 w-72 rounded-full bg-amber/15 blur-[100px]" aria-hidden="true" />
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-strong sm:text-5xl">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">{sub}</p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button to={primary.to} arrow onClick={onPrimaryClick}>
              {primary.label}
            </Button>
            {secondary && (
              <Button to={secondary.to} variant="ghost">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </AnimatedSection>
    </Container>
  </section>
)

export default CTASection
