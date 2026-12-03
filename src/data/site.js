import {
  Search,
  Share2,
  Target,
  DollarSign,
  BarChart3,
  Rocket,
  Brain,
  Zap,
  MousePointer,
  TrendingUp,
  Award,
  Clock,
  MessageCircle,
  Shield,
  Megaphone,
  GraduationCap,
  MousePointerClick,
  LineChart,
  ShieldCheck,
  Cloud,
  Trophy,
} from 'lucide-react'

export const SITE = {
  name: 'Arbivana',
  email: 'info@arbivana.com',
  addressLines: ['531A Upper Cross Street', '#04-95 Hong Lim Complex', 'Singapore 051531'],
  addressOneLine: '531A Upper Cross Street, #04-95 Hong Lim Complex, Singapore 051531',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=531A+Upper+Cross+Street+Hong+Lim+Complex+Singapore+051531',
  mapsEmbed:
    'https://www.google.com/maps?q=531A%20Upper%20Cross%20Street%20%2304-95%20Hong%20Lim%20Complex%2C%20Singapore%20051531&output=embed',
  hours: [
    { day: 'Monday - Friday', time: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', time: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
  footerHours: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM'],
}

export const NAV = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service', match: '/service' },
  { name: 'Career', href: '/career/career-openings', match: '/career' },
  { name: 'Contact', href: '/contact' },
]

// Services dropdown (header, desktop and mobile).
export const NAV_SERVICES = [
  { slug: 'search-arbitrage', title: 'Search Arbitrage', icon: Search },
  { slug: 'social-media-marketing', title: 'Social Media Marketing', icon: Share2 },
  { slug: 'monetisation', title: 'Monetisation Solutions', icon: DollarSign },
  { slug: 'digitalmarketing', title: 'Digital Marketing', icon: BarChart3 },
]

// Footer service labels, each linked to the closest matching service page.
export const FOOTER_SERVICES = [
  { name: 'Digital Marketing Strategy', href: '/service/digitalmarketing' },
  { name: 'SEO & Content Marketing', href: '/service' },
  { name: 'Paid Ads (Google/Facebook)', href: '/service/digitalmarketing' },
  { name: 'Conversion Rate Optimization', href: '/service/conversion-optimization' },
  { name: 'Affiliate Monetisation', href: '/service/monetisation' },
  { name: 'Analytics & Tracking', href: '/service/digitalmarketing' },
]

export const QUICK_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Career', href: '/career/career-openings' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
]

// ---------- Home ----------

export const HOME_STATS = [
  { number: '5x', label: 'Avg. ROAS on Paid' },
  { number: '+210%', label: 'Organic Traffic YoY' },
  { number: '+32%', label: 'CVR Uplift from CRO' },
  { number: '24/7', label: 'Monitoring & Support' },
]

export const TRUST = [
  { icon: Shield, text: 'GDPR Compliant' },
  { icon: Award, text: 'Certified Experts' },
  { icon: Clock, text: '24/7 Support' },
]

export const HOME_SERVICES = [
  {
    icon: Search,
    accent: 'coral',
    title: 'Search Arbitrage',
    description: 'Acquire undervalued clicks and route them to high-RPM demand for profit.',
    features: ['High-intent click acquisition', 'Premium demand partners', 'Compliance & scrub protection', 'Price-map routing'],
    image: 'https://images.unsplash.com/photo-1607703703674-df96af81dffa?w=400&h=300&fit=crop',
    link: '/service/search-arbitrage',
    span: 'lg:col-span-2',
  },
  {
    icon: Share2,
    accent: 'amber',
    title: 'Social Media Marketing',
    description: 'Platform-native ads and content that entertain, educate and convert.',
    features: ['Facebook/Instagram ads', 'TikTok & Snapchat creatives', 'LinkedIn B2B lead gen', 'Influencer & UGC'],
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=300&fit=crop',
    link: '/service/social-media-marketing',
    span: '',
  },
  {
    icon: Target,
    accent: 'coral',
    title: 'Conversion Optimization',
    description: 'Data-driven CRO strategies that maximize your conversion rates',
    features: ['A/B Testing', 'UX Analysis', 'Funnel Optimization', 'Landing Pages'],
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=300&fit=crop',
    link: '/service/conversion-optimization',
    span: '',
  },
  {
    icon: DollarSign,
    accent: 'amber',
    title: 'Monetisation Solutions',
    description: 'Grow ARPU with ads, affiliates and subscriptions — without hurting UX.',
    features: ['Ad stack & mediation', 'Affiliate programs', 'Subscriptions & paywalls', 'Yield analytics'],
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=300&fit=crop',
    link: '/service/monetisation',
    span: 'lg:col-span-2',
  },
  {
    icon: BarChart3,
    accent: 'coral',
    title: 'Digital Marketing',
    description: 'Full-funnel growth: Google Ads, App Installs, Lead Gen, Affiliate, E-commerce.',
    features: ['Google Ads/PMax', 'App Install campaigns', 'Lead gen funnels', 'Affiliate & E-com growth'],
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?w=400&h=300&fit=crop',
    link: '/service/digitalmarketing',
    span: '',
  },
  {
    icon: Rocket,
    accent: 'amber',
    title: 'Growth Marketing',
    description: 'End-to-end growth strategies that scale your business sustainably',
    features: ['Growth Hacking', 'Retention Strategies', 'Viral Marketing', 'Scaling Systems'],
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop',
    link: '/service/growth-marketing',
    span: 'lg:col-span-2',
  },
]

export const WHY_CHOOSE_HOME = [
  { icon: Award, title: 'Expert Team', desc: 'Our certified digital marketing experts bring years of experience and proven strategies to every project, ensuring maximum ROI.' },
  { icon: Clock, title: 'Fast Results', desc: 'We understand the importance of speed in digital marketing. Our optimized processes deliver measurable results within 30 days.' },
  { icon: MessageCircle, title: '24/7 Support', desc: 'Our dedicated support team is always available to help you optimize campaigns, troubleshoot issues, and maximize performance.' },
]

export const PROCESS_HOME = [
  { step: '01', icon: Search, title: 'Audit & Analysis', text: 'Comprehensive analysis of your current digital presence, competitors, and growth opportunities.' },
  { step: '02', icon: Brain, title: 'Strategy Development', text: 'Custom growth strategy tailored to your business goals, target audience, and market position.' },
  { step: '03', icon: Zap, title: 'Implementation', text: 'Rapid deployment of campaigns across all channels with continuous optimization and testing.' },
  { step: '04', icon: TrendingUp, title: 'Scale & Optimize', text: 'Continuous monitoring, optimization, and scaling to maximize ROI and sustainable growth.' },
]

export const REVENUE_ENGINE = [
  {
    icon: Target,
    title: 'Paid Media',
    description: 'ROAS-driven campaigns on Google, Meta and LinkedIn with continuous creative testing.',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&h=200&fit=crop',
    // Decorative bar heights for the illustrative explorer (index points, cost = 100).
    cost: 100,
    revenue: 142,
  },
  {
    icon: Search,
    title: 'SEO Growth',
    description: 'Technical fixes, topical maps and content velocity to capture high-intent demand.',
    image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=300&h=200&fit=crop',
    cost: 100,
    revenue: 128,
  },
  {
    icon: MousePointer,
    title: 'CRO & Experimentation',
    description: 'A/B tests, funnel analysis and UX improvements for higher conversion rates.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=200&fit=crop',
    cost: 100,
    revenue: 118,
  },
  {
    icon: DollarSign,
    title: 'Affiliate Monetisation',
    description: 'Partner sourcing, payout optimization and tracking to add incremental revenue.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=300&h=200&fit=crop',
    cost: 100,
    revenue: 136,
  },
]

export const HOME_TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc.',
    role: 'CEO',
    content: 'Arbivana transformed our digital presence. Their team delivered an exceptional web application that exceeded our expectations.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    company: 'E-commerce Solutions',
    role: 'CTO',
    content: "Outstanding mobile app development. The team's expertise and attention to detail made all the difference.",
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    company: 'Creative Agency',
    role: 'Creative Director',
    content: 'Professional, reliable, and innovative. Arbivana helped us achieve our digital transformation goals.',
    rating: 5,
  },
]

// ---------- Services page ----------

export const SERVICES_PAGE = [
  {
    icon: Search,
    accent: 'coral',
    title: 'Search Arbitrage',
    description: 'Profit-focused arbitrage strategies that buy traffic at scale and monetize through top-tier demand partners.',
    features: [
      'High-intent keyword acquisition',
      'Auto-rotation of landers and funnels',
      'Quality scoring, throttling and scrub protection',
      'Real-time bid & budget automation',
      'Supply–demand price mapping',
      'LTV-driven optimizations',
    ],
    price: 'Custom rev-share / fixed + performance',
    image: 'https://images.unsplash.com/photo-1553532435-93d532a45f54?w=400&h=300&fit=crop',
    link: '/service/search-arbitrage',
  },
  {
    icon: Share2,
    accent: 'amber',
    title: 'Social Media Marketing',
    description: 'Engaging social campaigns that build communities and drive sales',
    features: ['Paid Social Campaigns', 'Content Creation & Strategy', 'Community Management', 'Influencer Partnerships', 'Social Commerce', 'Analytics & Reporting'],
    price: 'Starting from $3,000/month',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
    link: '/service/social-media-marketing',
  },
  {
    icon: Target,
    accent: 'coral',
    title: 'Conversion Optimization',
    description: 'Data-driven CRO strategies that maximize your conversion rates',
    features: ['A/B Testing & Experiments', 'UX Analysis & Optimization', 'Landing Page Optimization', 'Funnel Analysis', 'User Behavior Tracking', 'ROI Improvement'],
    price: 'Starting from $2,000/month',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    link: '/service/conversion-optimization',
  },
  {
    icon: DollarSign,
    accent: 'amber',
    title: 'Revenue Monetization',
    description: 'Strategic monetization solutions to maximize your revenue streams',
    features: ['Affiliate Program Management', 'Ad Revenue Optimization', 'Subscription Model Setup', 'E-commerce Optimization', 'Revenue Analytics', 'Monetization Strategy'],
    price: 'Starting from $2,500/month',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    link: '/service/monetisation',
  },
  {
    icon: BarChart3,
    accent: 'coral',
    title: 'Analytics & Tracking',
    description: 'Comprehensive analytics setup for data-driven decision making',
    features: ['GA4 Implementation & Setup', 'Custom Tracking & Events', 'Reporting Dashboards', 'ROI Analysis & Attribution', 'Data Visualization', 'Performance Monitoring'],
    price: 'Starting from $1,500/month',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    link: '/service/digitalmarketing',
  },
  {
    icon: Rocket,
    accent: 'amber',
    title: 'Growth Marketing',
    description: 'End-to-end growth strategies that scale your business sustainably',
    features: ['Growth Hacking Strategies', 'Retention & Loyalty Programs', 'Viral Marketing Campaigns', 'Scaling Systems', 'Market Expansion', 'Performance Optimization'],
    price: 'Starting from $4,000/month',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
    link: '/service/growth-marketing',
  },
]

export const PROCESS_SERVICES = [
  { step: '01', icon: Search, title: 'Audit & Analysis', text: 'Comprehensive analysis of your current digital presence and growth opportunities' },
  { step: '02', icon: Brain, title: 'Strategy Development', text: 'Custom growth strategy tailored to your business goals and target audience' },
  { step: '03', icon: Zap, title: 'Implementation', text: 'Rapid deployment of campaigns across all channels with continuous optimization' },
  { step: '04', icon: MousePointer, title: 'Testing & Optimization', text: 'A/B testing and data-driven optimization to maximize performance' },
  { step: '05', icon: TrendingUp, title: 'Scale & Growth', text: 'Scaling successful campaigns and expanding to new growth channels' },
  { step: '06', icon: BarChart3, title: 'Monitor & Report', text: 'Continuous monitoring, reporting, and strategic adjustments for sustained growth' },
]

// ---------- Career ----------

export const JOBS = [
  {
    title: 'Performance Marketing Manager (Paid Media)',
    department: 'Growth Marketing',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '4-6 years',
    icon: Megaphone,
    description:
      'Own ROAS-driven campaigns across Google, Meta, and LinkedIn. You will manage budgets, build experiments, and scale winners to hit CAC/LTV targets.',
    requirements: [
      'Hands-on with Google Ads, Facebook Ads, and LinkedIn Ads',
      'Deep understanding of attribution and pixel/server-side tracking',
      'Strong command of A/B testing and creative iteration',
      'Proven track record managing 6–7 figure monthly budgets',
    ],
  },
  {
    title: 'SEO & Content Lead',
    department: 'Organic Growth',
    location: 'Remote',
    type: 'Full-time',
    experience: '4+ years',
    icon: BarChart3,
    description:
      'Lead our SEO strategy: technical audits, topical maps, briefs, and content velocity to capture high-intent traffic and monetize via funnels.',
    requirements: [
      'Technical SEO (Core Web Vitals, schema, internal linking)',
      'Editorial strategy and content operations',
      'Experience with Ahrefs/Semrush/Search Console',
      'Results improving rankings and organic conversions',
    ],
  },
  {
    title: 'CRO/Analytics Specialist',
    department: 'Conversion & Monetisation',
    location: 'Remote',
    type: 'Full-time',
    experience: '3-5 years',
    icon: LineChart,
    description:
      'Increase revenue per visitor using experimentation. You will design hypotheses, implement tests, and quantify uplift end-to-end.',
    requirements: [
      'GA4, GTM, Looker/Data Studio proficiency',
      'Experiment design with Optimizely/VWO/Google Optimize alternatives',
      'SQL or spreadsheet modeling skills',
      'Comfort collaborating with design and engineering',
    ],
  },
  {
    title: 'Affiliate Partnerships Manager',
    department: 'Monetisation',
    location: 'Remote',
    type: 'Full-time',
    experience: '3+ years',
    icon: MousePointerClick,
    description:
      'Build and manage affiliate programs. Source partners, negotiate terms, and optimize EPC/CR with creative and landing page improvements.',
    requirements: [
      'Experience with affiliate networks and tracking platforms',
      'Strong partner management and negotiation skills',
      'Understanding of funnels and payout structures',
      'Copy/creative feedback for higher CTR/CVR',
    ],
  },
  {
    title: 'MarTech Engineer (Tracking/Automation)',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    experience: '3-5 years',
    icon: Cloud,
    description:
      'Own analytics and automation: server-side tagging, ETL to warehouse, and marketing data pipelines to enable precise attribution.',
    requirements: [
      'GTM server-side/Segment/RudderStack experience',
      'Event schemas and data modelling',
      'APIs, webhooks, and automation tools (Zapier/Make)',
      'Privacy compliance and data governance awareness',
    ],
  },
]

export const CAREER_BENEFITS = [
  { icon: Trophy, title: 'Performance Bonuses', description: 'Revenue-share and KPI bonuses for real impact' },
  { icon: GraduationCap, title: 'Learning Budget', description: 'Courses, tools, and conferences covered' },
  { icon: ShieldCheck, title: 'Remote-first Culture', description: 'Flexible hours and async collaboration' },
  { icon: Rocket, title: 'High-growth Environment', description: 'Ship fast, measure, and scale winners' },
]

export const HIRING_STEPS = [
  { step: '1', title: 'Application', description: 'Share your resume, portfolio, and impact highlights' },
  { step: '2', title: 'Initial Review', description: "We assess experience and outcomes you've driven" },
  { step: '3', title: 'Interview', description: 'Skills chat and a short practical exercise' },
  { step: '4', title: 'Decision', description: 'Offer with clear KPIs and growth path' },
]
