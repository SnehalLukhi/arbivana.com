import { Award, BarChart3, Clock, Gamepad2, Globe, Shield, Smartphone, Target, TrendingUp, Users } from 'lucide-react'
import QuoteShowcase from '../components/QuoteShowcase'

const PLATFORMS = [
  {
    name: 'App Monetization',
    icon: Smartphone,
    description: 'Transform your mobile app into a revenue powerhouse',
    features: [
      'AdMob, MAX, IronSource mediation setup and optimization',
      'Rewarded video ads for key user actions and engagement',
      'In-app purchase (IAP) strategy and pricing optimization',
      'Subscription models with retention-focused onboarding',
      'Hybrid monetization combining ads and premium features',
      'Advanced analytics and cohort analysis for LTV optimization',
      'A/B testing for ad placements and frequency capping',
      'Fraud protection and brand safety implementation',
    ],
    benefits: ['Up to 500% ARPDAU increase', 'Advanced mediation', 'Real-time optimization'],
    revenue: 'Up to $100K/month potential',
    stats: ['2.8M+ apps monetized', 'Average 300% revenue increase', '99.9% uptime guarantee'],
  },
  {
    name: 'Web Monetization',
    icon: Globe,
    description: 'Maximize website revenue with advanced ad technology',
    features: [
      'Header bidding setup with Prebid.js and Google Ad Manager',
      'Programmatic advertising with multiple SSPs and DSPs',
      'Native advertising integration and sponsored content',
      'Video advertising with outstream and instream formats',
      'Affiliate marketing integration and revenue sharing',
      'Subscription paywalls and premium content monetization',
      'Email monetization and newsletter advertising',
      'Performance optimization and Core Web Vitals protection',
    ],
    benefits: ['Up to 400% RPM increase', 'Header bidding', 'Multi-format ads'],
    revenue: 'Up to $200K/month potential',
    stats: ['50M+ page views optimized', 'Average 250% RPM increase', 'Sub-100ms load times'],
  },
  {
    name: 'Game Monetization',
    icon: Gamepad2,
    description: 'Optimize game revenue across casual and hardcore genres',
    features: [
      'Balanced ad and IAP monetization strategy',
      'Rewarded video ads for lives, coins, and power-ups',
      'Playable ads and interactive advertising formats',
      'LiveOps events and limited-time offers optimization',
      'Player progression and retention-focused monetization',
      'Cross-platform monetization (mobile, web, console)',
      'Esports and tournament monetization strategies',
      'Creator economy and user-generated content monetization',
    ],
    benefits: ['Up to 600% LTV increase', 'LiveOps expertise', 'Cross-platform'],
    revenue: 'Up to $500K/month potential',
    stats: ['100M+ players monetized', 'Average 400% LTV increase', '24/7 live operations'],
  },
].map((p) => ({ ...p, featuresLabel: 'Key Features:', benefitsLabel: 'Key Benefits:' }))

const FRAMEWORK = [
  {
    title: 'Ad Revenue Optimization',
    description: 'Maximize ad revenue across all platforms',
    features: ['Advanced mediation and waterfall optimization', 'Real-time bidding and floor price management', 'Brand safety and fraud protection', 'Cross-platform ad serving'],
  },
  {
    title: 'Subscription Models',
    description: 'Build recurring revenue streams',
    features: ['Freemium to premium conversion strategies', 'Retention-focused onboarding flows', 'Pricing optimization and A/B testing', 'Churn prediction and win-back campaigns'],
  },
  {
    title: 'In-App Purchases',
    description: 'Optimize IAP revenue and user experience',
    features: ['Strategic placement and timing optimization', 'Bundle creation and limited-time offers', 'Price elasticity testing and optimization', 'Purchase flow simplification'],
  },
  {
    title: 'Affiliate & Partnerships',
    description: 'Diversify revenue through partnerships',
    features: ['Affiliate program setup and management', 'Influencer and creator partnerships', 'Brand collaboration and sponsorship deals', 'Revenue sharing and commission optimization'],
  },
]

const fields = [
  { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
  { name: 'email', label: 'Email Address', type: 'email', kind: 'email', required: true, placeholder: 'Enter your email' },
  { name: 'company', label: 'Company Name', placeholder: 'Enter your company name' },
  { name: 'website', label: 'Website/App URL', kind: 'url', placeholder: 'https://yourwebsite.com or App Store link' },
  {
    name: 'platform',
    label: 'Platform Type',
    as: 'select',
    required: true,
    emptyLabel: 'Select platform',
    options: ['Mobile App (iOS/Android)', 'Web Application', 'Game (Mobile/Web/Console)', 'Multi-Platform', 'Other'],
  },
  {
    name: 'monthlyUsers',
    label: 'Monthly Active Users',
    as: 'select',
    emptyLabel: 'Select user count',
    options: ['Under 1,000', '1,000 - 10,000', '10,000 - 100,000', '100,000 - 1M', '1M - 10M', 'Over 10M'],
  },
  {
    name: 'currentRevenue',
    label: 'Current Monthly Revenue',
    as: 'select',
    emptyLabel: 'Select revenue range',
    options: ['Under $1,000', '$1,000 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000 - $50,000', '$50,000 - $100,000', 'Over $100,000'],
  },
  {
    name: 'timeline',
    label: 'Timeline for Implementation',
    as: 'select',
    emptyLabel: 'Select timeline',
    options: ['ASAP (Within 1 week)', 'Within 1 month', '2-3 months', '3-6 months', 'Flexible timeline'],
  },
  {
    name: 'goals',
    label: 'What are your main monetization goals?',
    as: 'textarea',
    required: true,
    full: true,
    placeholder: 'Tell us about your revenue goals, target metrics (ARPDAU, RPM, LTV), and any specific monetization challenges...',
  },
]

const MonetisationQuote = () => (
  <QuoteShowcase
    hero={{
      eyebrow: 'Monetization Solutions',
      title: 'Maximize',
      accentWord: 'Revenue',
      titleEnd: 'Across All Platforms',
      text: 'Transform your App, Web, and Game properties into revenue-generating machines. Our proven strategies deliver measurable results across all monetization channels.',
      stats: [
        { icon: TrendingUp, value: '500%', label: 'Average Revenue Increase' },
        { icon: Users, value: '1000+', label: 'Apps & Websites Optimized' },
        { icon: Globe, value: '50+', label: 'Countries Served' },
        { icon: Award, value: '99.9%', label: 'Uptime Guarantee' },
      ],
    }}
    showcase={{
      heading: 'Platform-Specific Monetization',
      sub: 'Each platform requires unique monetization strategies. We specialize in maximizing revenue across Apps, Web, and Games.',
      items: PLATFORMS,
    }}
    framework={{
      heading: 'Our Monetization Framework',
      sub: 'We use proven strategies to maximize revenue across all monetization channels',
      items: FRAMEWORK,
    }}
    form={{
      heading: 'Get Your Monetization Strategy',
      sub: "Tell us about your platform and goals, and we'll create a personalized monetization plan",
      props: {
        formId: 'quote_monetisation',
        fields,
        submitLabel: 'Get My Monetization Strategy',
        successTitle: 'Monetization strategy request is ready',
        note: "We'll respond within 24 hours with your personalized monetization plan",
      },
    }}
    why={{
      heading: 'Why Choose Arbivana?',
      sub: "We're not just another monetization company. We're your strategic partner in maximizing revenue across all platforms.",
      items: [
        { icon: Target, title: 'Platform Expertise', description: 'Deep knowledge of App, Web, and Game monetization best practices' },
        { icon: Shield, title: 'Revenue Protection', description: 'Advanced fraud protection and brand safety across all platforms' },
        { icon: BarChart3, title: 'Data-Driven Optimization', description: 'Real-time analytics and AI-powered optimization for maximum revenue' },
        { icon: Clock, title: '24/7 Support', description: 'Round-the-clock monitoring and optimization for your success' },
      ],
    }}
    cta={{
      heading: 'Ready to Maximize Your Revenue?',
      sub: "Join hundreds of developers and publishers who've increased their revenue by 500%+ with our proven monetization strategies.",
      primary: { to: '/monetisationquote#quote-form', label: 'Get Started Now' },
      secondary: { to: '/contact', label: 'Schedule a Call' },
    }}
  />
)

export default MonetisationQuote
