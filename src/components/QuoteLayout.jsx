import AnimatedSection from './AnimatedSection'
import PageHero from './PageHero'
import QuoteForm from './QuoteForm'
import { Container, GlowCard } from './ui'
import { CheckCircle } from 'lucide-react'

// Layout for the general quote page: a short "what's included" list beside the form.
const QuoteLayout = ({ hero, includedTitle, included, form }) => (
  <>
    <PageHero eyebrow={hero.eyebrow} title={hero.title} accentWord={hero.accentWord}>
      {hero.text}
    </PageHero>

    <section className="pb-20 sm:pb-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
        <AnimatedSection>
          <GlowCard accent="coral" className="p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-strong md:text-3xl">{includedTitle}</h2>
            <ul className="mt-6 space-y-3.5">
              {included.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-strong sm:text-base">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-none text-coral-deep" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </GlowCard>
        </AnimatedSection>

        <AnimatedSection delay={0.12}>
          <QuoteForm {...form} />
        </AnimatedSection>
      </Container>
    </section>
  </>
)

export default QuoteLayout
