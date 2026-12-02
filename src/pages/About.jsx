import { Award, BarChart3, Brain, DollarSign, Eye, Rocket, Search, Shield, Target, TrendingUp, Zap } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import Testimonials from '../components/Testimonials'
import { Container, GlowCard, IconBadge, Photo, SectionHeading } from '../components/ui'
import { track } from '../utils/tracking'

const VALUES = [
  { icon: Target, title: 'Performance-Driven', description: 'We focus on measurable results and ROI-driven strategies that deliver real business value' },
  { icon: Brain, title: 'Data Intelligence', description: 'We leverage advanced analytics and AI to make informed decisions and optimize campaigns' },
  { icon: Zap, title: 'Innovation First', description: 'We embrace cutting-edge technologies and creative solutions to stay ahead of the curve' },
  { icon: Shield, title: 'Transparency', description: 'We maintain complete transparency in our processes, reporting, and client relationships' },
]

const TEAM = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    expertise: 'Digital Strategy & Growth',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
    description: '15+ years in digital marketing, former Google Ads strategist',
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    expertise: 'Technical Innovation',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    description: 'Expert in marketing automation and analytics platforms',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Growth',
    expertise: 'Performance Marketing',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    description: 'Specialized in paid media and conversion optimization',
  },
]

const DISCIPLINES = [
  { icon: Search, title: 'Search Marketing', desc: 'SEO specialists and Google Ads experts who drive qualified traffic and maximize conversion rates.' },
  { icon: BarChart3, title: 'Analytics & CRO', desc: 'Data analysts and conversion optimization experts who turn insights into revenue growth.' },
  { icon: Rocket, title: 'Growth Strategy', desc: 'Strategic thinkers who develop scalable marketing systems and revenue optimization strategies.' },
]

const ACHIEVEMENTS = [
  { icon: DollarSign, title: '$50M+ Revenue Generated', description: 'For our clients through strategic digital marketing campaigns' },
  { icon: BarChart3, title: '500% Average ROAS', description: 'Across all paid media campaigns we manage' },
  { icon: TrendingUp, title: '300% Growth Rate', description: 'Average client revenue increase within first year' },
  { icon: Award, title: 'Industry Recognition', description: 'Certified Google, Meta, and LinkedIn marketing partners' },
]

const STATS = [
  { n: '5+', l: 'Years Experience' },
  { n: '500+', l: 'Campaigns Managed' },
  { n: '150+', l: 'Happy Clients' },
  { n: '24/7', l: 'Support' },
]

const ABOUT_TESTIMONIALS = [
  {
    name: 'Alex Morgan',
    company: 'FinTech Co.',
    role: 'Founder',
    content: 'Arbivana accelerated our launch and improved conversions by 35%. Their data-driven approach transformed our marketing ROI.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    company: 'E-commerce Solutions',
    role: 'CMO',
    content: 'The team delivered exceptional results across all channels. Our revenue increased by 300% within the first year.',
    rating: 5,
  },
  {
    name: 'David Chen',
    company: 'SaaS Startup',
    role: 'CEO',
    content: 'Outstanding expertise in digital marketing. They built a scalable growth system that continues to drive results.',
    rating: 5,
  },
]

const hi = 'font-semibold text-coral-deep'

const About = () => (
  <>
    <PageHero eyebrow="About Our Mission" title="About" accentWord="Arbivana">
      We&apos;re the <span className="font-semibold text-strong">digital marketing and revenue growth experts</span> who turn traffic into profit. Our data-driven approach and innovative strategies help businesses scale faster than ever.
    </PageHero>

    {/* Who we are */}
    <section className="pb-20 sm:pb-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedSection>
          <p className="eyebrow mb-4">Our Story</p>
          <h2 className="font-display text-3xl font-bold leading-tight text-strong sm:text-5xl">Who We Are</h2>
          <p className="mt-6 text-base leading-relaxed text-body sm:text-lg">
            Arbivana is a <span className={hi}>performance-driven digital marketing agency</span> specializing in revenue growth, conversion optimization, and scalable marketing systems. Founded in 2019, we&apos;ve evolved from a small startup to a trusted growth partner for businesses worldwide.
          </p>
          <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
            Our team of <span className={hi}>certified digital marketing experts</span>, data analysts, and growth strategists work together to deliver measurable results that drive business growth and maximize ROI across all digital channels.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3">
            {STATS.map((s, i) => (
              <li key={s.l} className="rounded-2xl border border-line bg-surface shadow-card p-5">
                <p className={`font-display text-3xl font-extrabold ${i % 2 ? 'text-amber-deep' : 'text-coral-deep'}`}>{s.n}</p>
                <p className="mt-1 text-sm font-medium text-body">{s.l}</p>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-line">
              <Photo
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                alt="Our Digital Marketing Team"
                initial="Team"
                className="aspect-[3/2] w-full object-cover"
                width="600"
                height="400"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute -top-4 right-3 animate-float rounded-2xl border border-line bg-surface/95 p-4 shadow-xl backdrop-blur sm:-right-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-coral-deep" aria-hidden="true" />
                <div>
                  <p className="text-lg font-bold text-strong">500% ROAS</p>
                  <p className="text-xs text-muted">Average</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 left-3 animate-float-slow rounded-2xl border border-line bg-surface/95 p-4 shadow-xl backdrop-blur sm:-left-4">
              <div className="flex items-center gap-2">
                <DollarSign className="h-6 w-6 text-amber-deep" aria-hidden="true" />
                <div>
                  <p className="text-lg font-bold text-strong">$50M+</p>
                  <p className="text-xs text-muted">Revenue Generated</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>

    {/* Core values */}
    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            title={
              <>
                Our Core <span className="text-gradient">Values</span>
              </>
            }
          >
            These values guide everything we do and shape our company culture in the digital marketing space.
          </SectionHeading>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="mt-12">
          <AdBanner
            title="Partner Offer"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
            href="/offer"
            onClick={() => track('ad_click', { location: 'about_top_ad' })}
          />
        </AnimatedSection>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <AnimatedSection key={v.title} delay={0.06 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-7 text-center">
                <div className="flex justify-center">
                  <IconBadge icon={v.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-strong">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{v.description}</p>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    {/* Mission & vision */}
    <section className="py-20 sm:py-28">
      <Container className="grid gap-4 md:grid-cols-2">
        <AnimatedSection>
          <GlowCard accent="coral" className="h-full p-8 text-center sm:p-10">
            <div className="flex justify-center">
              <IconBadge icon={Target} accent="coral" size="lg" />
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold text-strong">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-body">
              To empower businesses through <span className="font-semibold text-strong">data-driven digital marketing strategies</span> that drive measurable growth, enhance conversion rates, and create sustainable revenue streams that scale with their success.
            </p>
          </GlowCard>
        </AnimatedSection>
        <AnimatedSection delay={0.08}>
          <GlowCard accent="amber" className="h-full p-8 text-center sm:p-10">
            <div className="flex justify-center">
              <IconBadge icon={Eye} accent="amber" size="lg" />
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold text-strong">Our Vision</h2>
            <p className="mt-4 leading-relaxed text-body">
              To be the <span className="font-semibold text-strong">leading digital marketing and monetization partner</span>, recognized globally for our innovative approach, exceptional ROI delivery, and commitment to transforming businesses into revenue-generating powerhouses.
            </p>
          </GlowCard>
        </AnimatedSection>
      </Container>
    </section>

    {/* Team */}
    <section className="border-y border-line bg-surface-alt py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            title={
              <>
                Meet Our <span className="text-gradient">Expert Team</span>
              </>
            }
          >
            Our diverse team of certified digital marketing experts brings together years of experience, cutting-edge knowledge, and passion for driving measurable results.
          </SectionHeading>
        </AnimatedSection>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TEAM.map((m, i) => (
            <AnimatedSection key={m.name} delay={0.07 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-8 text-center">
                <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-coral to-amber p-[3px]">
                  <Photo src={m.image} alt={m.name} initial={m.name} className="h-full w-full rounded-full border-2 border-white object-cover" width="96" height="96" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-strong">{m.name}</h3>
                <p className="text-sm font-semibold text-coral-deep">{m.role}</p>
                <p className="mb-4 text-xs text-muted">{m.expertise}</p>
                <p className="text-sm leading-relaxed text-body">{m.description}</p>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {DISCIPLINES.map((d, i) => (
            <AnimatedSection key={d.title} delay={0.07 * i}>
              <div className="h-full rounded-3xl border border-line bg-surface shadow-card p-8 text-center">
                <div className="flex justify-center">
                  <IconBadge icon={d.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-strong">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{d.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    {/* Achievements */}
    <section className="py-20 sm:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            align="center"
            title={
              <>
                Our <span className="text-gradient">Achievements</span>
              </>
            }
          >
            Real results that speak to our expertise and commitment to client success.
          </SectionHeading>
        </AnimatedSection>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a, i) => (
            <AnimatedSection key={a.title} delay={0.06 * i}>
              <GlowCard accent={i % 2 ? 'amber' : 'coral'} className="h-full p-7 text-center">
                <div className="flex justify-center">
                  <IconBadge icon={a.icon} accent={i % 2 ? 'amber' : 'coral'} size="lg" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-strong">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{a.description}</p>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>

    <Testimonials items={ABOUT_TESTIMONIALS} />

    <CTASection
      heading="Ready to Scale Your Business?"
      sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
      primary={{ to: '/contact', label: 'Get Free Audit' }}
      secondary={{ to: '/service', label: 'View Services' }}
      onPrimaryClick={() => track('cta_click', { location: 'about_bottom_cta' })}
    />
  </>
)

export default About
