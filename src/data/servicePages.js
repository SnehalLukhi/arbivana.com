import { Search, Share2, DollarSign, BarChart3, Target, Rocket } from 'lucide-react'

const U = (id, w = 1200) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

// Block types rendered by pages/ServiceDetail.jsx:
//  intro | tabs | cardGrid | overview | features | cta
export const SERVICE_PAGES = {
  'search-arbitrage': {
    icon: Search,
    badge: 'Search Arbitrage',
    title: 'Search Arbitrage',
    tagline: 'Acquire undervalued clicks and convert them with premium demand partners.',
    quote: '/searcharbitragesquote',
    blocks: [
      {
        type: 'intro',
        image: { src: U('photo-1501504905252-473c47e087f8'), alt: 'Search arbitrage analytics' },
        paragraphs: [
          'We buy undervalued clicks from multiple sources and monetize them through premium demand partners.',
          'Our system auto-routes traffic to Afd, Rsoc, Afs, Yahoo and Bing based on yield, compliance and user intent.',
          'Everything is measured server-side with real-time throttling, scrub protection and price-mapping.',
        ],
        cta: { label: 'Get Started', to: '/searcharbitragesquote' },
      },
      {
        type: 'tabs',
        heading: 'Arbitrage Partners',
        sub: 'Afd, Rsoc, Afs, Yahoo & Bing — the core partners we integrate with and optimize across.',
        tabs: [
          {
            label: 'Afd',
            title: 'Afd (Google AdSense for Domains)',
            desc: "Transform parked domains into high-converting revenue streams with Google's premium demand ecosystem and AI-powered optimization.",
            bullets: [
              'AI-driven feed integration with real-time quality scoring and RPM optimization.',
              'Advanced page-level A/B testing for maximum revenue per visitor.',
              'Enterprise-grade throttling, fraud protection, and compliance monitoring.',
              '2025-ready: Machine learning algorithms for predictive yield optimization.',
              'Global scale: Multi-region deployment with localized ad experiences.',
            ],
          },
          {
            label: 'Rsoc',
            title: 'Rsoc',
            desc: 'Revolutionary search arbitrage platform connecting premium publishers with high-intent buyers through advanced programmatic infrastructure.',
            bullets: [
              'Next-gen multi-feed demand orchestration with real-time bid optimization.',
              'AI-powered compliance filtering and brand safety protection.',
              'Dynamic bid shading and floor optimization for maximum yield.',
              '2025 innovation: Predictive analytics for traffic quality scoring.',
              'Enterprise integration: Seamless API connectivity and custom reporting.',
            ],
          },
          {
            label: 'Afs',
            title: 'Afs (AdSense for Search)',
            desc: "Monetize internal search traffic with Google's cutting-edge search monetization technology and privacy-first approach.",
            bullets: [
              'Advanced custom search UX with personalized ad placements and user experience optimization.',
              'AI-driven query-level blocking and brand safety with real-time content analysis.',
              'Server-side metrics, callbacks, and comprehensive analytics dashboard.',
              '2025 features: Privacy-compliant tracking and cookieless attribution.',
              'Global reach: Multi-language support with localized search experiences.',
            ],
          },
          {
            label: 'Yahoo',
            title: 'Yahoo Search Partners',
            desc: "Leverage Yahoo's premium search ecosystem with advanced monetization tools and global reach capabilities.",
            bullets: [
              'Direct Yahoo feed integration with real-time performance optimization.',
              'Advanced marketplace routing with intelligent traffic distribution.',
              'Enterprise-grade fallback rules and sub-100ms latency control.',
              "2025 advantage: Yahoo's privacy-focused advertising platform.",
              'Global monetization: Multi-region support with localized ad experiences.',
            ],
          },
          {
            label: 'Bing',
            title: 'Microsoft Bing Ads',
            desc: "Maximize revenue through Microsoft's sophisticated search advertising platform with AI-powered optimization.",
            bullets: [
              'Direct Microsoft feed integration with advanced bid management.',
              'AI-driven marketplace performance routing and yield optimization.',
              'Enterprise fallback rules with intelligent traffic allocation.',
              "2025 innovation: Microsoft's privacy-first advertising solutions.",
              'Global scale: Worldwide reach with localized targeting and optimization.',
            ],
          },
        ],
      },
      {
        type: 'cardGrid',
        heading: 'Arbitrage Partners',
        sub: 'We integrate with premium search demand and optimize in real time for RPM and compliance.',
        cols: 4,
        cards: [
          { title: 'Afd (AdSense for Domains)', image: U('photo-1523966211575-eb4a01e7dd51', 800), bullets: ['Quality scoring', 'RPM experiments', 'Scrub protection'] },
          { title: 'Rsoc', image: U('photo-1556761175-5973dc0f32e7', 800), bullets: ['Multi-feed orchestration', 'Compliance filtering', 'Bid shading'] },
          { title: 'Afs (AdSense for Search)', image: U('photo-1519389950473-47ba0277781c', 800), bullets: ['Custom search UI', 'Brand safety', 'Server-side metrics'] },
          { title: 'Yahoo + Bing', image: U('photo-1551288049-bebda4e38f71', 800), bullets: ['Direct feed testing', 'Marketplace routing', 'Latency control'] },
        ],
      },
      {
        type: 'cardGrid',
        cols: 3,
        cards: [
          { title: 'Acquire', image: U('photo-1517430816045-df4b7de11d1d', 1000), text: 'Buy undervalued clicks from multiple sources with smart budgets and rules.' },
          { title: 'Route', image: U('photo-1518770660439-4636190af475', 1000), text: 'Match queries to the best-paying partner in real time using our price map.' },
          { title: 'Monetize', image: U('photo-1520975916090-3105956dac38', 1000), text: 'Serve compliant results and high-RPM formats; measure, learn, and iterate.' },
        ],
      },
    ],
  },

  'social-media-marketing': {
    icon: Share2,
    badge: 'Social Media Marketing',
    title: 'Own Every Social Channel',
    tagline:
      'We build platform-native campaigns and creatives that entertain, educate and convert across Facebook, TikTok, Snapchat, LinkedIn and Twitter (X).',
    quote: '/socialmediamarketingquote',
    blocks: [
      {
        type: 'tabs',
        heading: 'Channel Playbooks',
        sub: 'High-impact creative formats, audience strategies and optimization frameworks for each platform.',
        tabs: [
          {
            label: 'Facebook',
            title: 'Facebook',
            image: U('photo-1516259762381-22954d7d3ad2'),
            bullets: [
              'Meta Advantage+ campaigns with AI-powered optimization',
              'Facebook Shops + Instagram Checkout integration',
              'Creator monetization through Reels Play bonus program',
              'Live shopping events with instant checkout',
              'Branded content partnerships and sponsored posts',
              'Advanced audience targeting with custom and lookalike audiences',
              'CAPI integration for enhanced conversion tracking',
              'Facebook Gaming monetization for content creators',
            ],
          },
          {
            label: 'TikTok',
            title: 'TikTok',
            image: U('photo-1600880292089-90e24be3bba1'),
            bullets: [
              'TikTok Shop integration with live commerce features',
              'Creator Fund and TikTok Creator Rewards program',
              'Branded hashtag challenges with viral potential',
              'Spark Ads on trending UGC content',
              'TikTok for Business advertising suite',
              'Influencer partnerships and creator collaborations',
              'TikTok LIVE gifts and virtual coins monetization',
              'Product showcase videos with direct purchase links',
            ],
          },
          {
            label: 'Snapchat',
            title: 'Snapchat',
            image: U('photo-1545239351-1141bd82e8a6'),
            bullets: [
              'AR Lens sponsorships and branded filters',
              'Snapchat Spotlight creator fund rewards',
              'Snap Ads with full-screen immersive experiences',
              'Snapchat Discover publisher partnerships',
              'Snapchat Public Profiles for business monetization',
              'Snapchat Shopping with AR try-on features',
              'Snapchat Games advertising integration',
              'Snap Map location-based advertising',
            ],
          },
          {
            label: 'LinkedIn',
            title: 'LinkedIn',
            image: U('photo-1551836022-d5d88e9218df'),
            bullets: [
              'LinkedIn Premium subscriptions and newsletter monetization',
              'LinkedIn Learning course creation and sales',
              'B2B lead generation with high-value prospects',
              'LinkedIn Events monetization and ticket sales',
              'LinkedIn Live streaming with sponsor integration',
              'LinkedIn Sales Navigator for enterprise clients',
              'LinkedIn Creator Accelerator Program',
              'LinkedIn Marketing Solutions for B2B growth',
            ],
          },
          {
            label: 'Twitter (X)',
            title: 'Twitter (X)',
            image: U('photo-1545235617-9465d2a55698'),
            bullets: [
              'Twitter Blue subscription revenue sharing',
              'Twitter Spaces monetization with ticketed events',
              'Twitter Creator Fund and Super Follows',
              'Promoted Tweets and Twitter Ads campaigns',
              'Twitter Shopping with product catalogs',
              'Twitter API monetization for developers',
              'Twitter Moments sponsorship opportunities',
              'Twitter Live streaming with monetization features',
            ],
          },
        ],
      },
      {
        type: 'features',
        heading: 'What You Get',
        sub: 'Everything you need for profitable social growth.',
        items: [
          { title: 'Creative System', text: 'Hooks, concepts and storyboards turned into platform-native variations each week.' },
          { title: 'Audience Playbooks', text: 'Warm & cold audiences, look-alikes and exclusions with budget guardrails.' },
          { title: 'Measurement', text: 'CAPI/Pixel, UTMs and channel dashboards with weekly learnings.' },
          { title: 'Optimization', text: 'Creative rotation, bidding and placement testing to hit CPA/KPI goals.' },
        ],
      },
      {
        type: 'cta',
        heading: 'Let’s Launch Your Best Social Yet',
        sub: 'Get a channel-wise plan with creatives, targeting, budgets and KPI projections.',
        label: 'Get Started',
        to: '/socialmediamarketingquote',
      },
    ],
  },

  monetisation: {
    icon: DollarSign,
    badge: 'Revenue Optimization',
    title: 'Monetisation Solutions',
    tagline: 'Turn traffic into predictable revenue.',
    quote: '/monetisationquote',
    heroImage: { src: U('photo-1556157381-9713bf2721fa'), alt: 'Monetisation dashboard' },
    blocks: [
      {
        type: 'overview',
        cards: [
          { title: 'App Monetization', desc: 'Increase ARPDAU with better placements, mediation and brand-safe demand.', icon: Rocket },
          { title: 'Web Monetization', desc: 'Optimize layout, formats and partners to lift eCPM and revenue.', icon: Share2 },
          { title: 'Game Monetization', desc: 'Balance ads and IAP for LTV growth across casual and mid-core.', icon: BarChart3 },
        ],
      },
      {
        type: 'tabs',
        tabs: [
          {
            label: 'App Monetization',
            heading: 'App Monetization',
            sub: 'Turn your mobile app into a revenue engine with smarter ad strategy, mediation and premium demand.',
            cards: [
              { title: 'Mediation & Waterfall', bullets: ['Set up AdMob, MAX, IronSource', 'Floor price testing by geo', 'Hybrid bidding + waterfall'] },
              { title: 'Ad Placements', bullets: ['Rewarded ads for key actions', 'Interstitial pacing controls', 'Native and banner balance'] },
              { title: 'Demand Partners', bullets: ['Direct deals and PMPs', 'Brand-safe SDK networks', 'Video + Playables mix'] },
              { title: 'Measurement', bullets: ['Revenue per user/segment', 'Consent + privacy compliance', 'Server-to-server postbacks'] },
              { title: 'LTV Optimization', bullets: ['Cohort analysis & pacing', 'A/B tests for formats', 'Churn-aware ad frequency'] },
              { title: 'Store Growth', bullets: ['ASA & UAC support', 'Creative testing for store', 'SKAN v4+ mapping'] },
            ],
          },
          {
            label: 'Web Monetization',
            heading: 'Web Monetization',
            sub: 'Unlock new revenue with better layouts, header bidding and affiliate flows for your site.',
            cards: [
              { title: 'Header Bidding', bullets: ['Prebid set-up & analytics', 'Price floors by device/geo', 'Server-side bidding tests'] },
              { title: 'Ad Layouts', bullets: ['CLS-safe placements', 'Sticky units & adhesion', 'Video outstream opportunities'] },
              { title: 'Demand & PMP', bullets: ['SSP mix & direct deals', 'Contextual + semantic targeting', 'Brand safety + IVT control'] },
              { title: 'Affiliate & Commerce', bullets: ['Topical hubs & comparators', 'Link tracking and ROAS', 'Hybrid ad + affiliate model'] },
              { title: 'Performance', bullets: ['Core Web Vitals protection', 'Lazy loading & defer', 'CDN + image optimization'] },
              { title: 'Analytics', bullets: ['Revenue by page/template', 'RPM heatmaps', 'A/B testing toolkit'] },
            ],
          },
          {
            label: 'Game Monetization',
            heading: 'Game Monetization',
            sub: 'Grow LTV with the right balance of ads and in-app purchases across genres.',
            cards: [
              { title: 'Ad Mix', bullets: ['Rewarded videos around high-value events', 'Playable + video for UA and monetization', 'Interstitial pacing without churn'] },
              { title: 'Economy & IAP', bullets: ['Bundles and limited-time offers', 'Price testing by cohort', 'Reward loops that retain'] },
              { title: 'A/B & LiveOps', bullets: ['Event-based promos', 'Remote config for tests', 'Weekly content cadence'] },
              { title: 'Mediation & SDKs', bullets: ['MAX/AdMob/ironSource setup', 'Network prioritization', 'Crash-safe updates'] },
              { title: 'Measurement', bullets: ['Revenue by cohort & geo', 'Ad-engagement vs churn', 'Consent + privacy compliance'] },
              { title: 'Brand Deals', bullets: ['In-game sponsorships', 'Playable brand integrations', 'Creator campaigns for launches'] },
            ],
          },
        ],
      },
      {
        type: 'cta',
        heading: 'Build Your Monetization Plan',
        sub: 'Get an App/Web/Game strategy with projected RPM, ARPDAU and LTV improvements.',
        label: 'Get Monetisation',
        to: '/monetisationquote',
      },
    ],
  },

  digitalmarketing: {
    icon: BarChart3,
    badge: 'Digital Marketing',
    title: 'Scale What Works',
    tagline: 'Google Ads, App Installs, Lead Gen, Affiliate and E-commerce — executed with measurement and speed.',
    quote: '/quote',
    blocks: [
      {
        type: 'tabs',
        tabs: [
          {
            label: 'Google Ads',
            heading: 'Google Ads',
            cards: [
              { title: 'Search & Performance Max', desc: 'Capture high-intent demand across keywords and inventory.', bullets: ['Granular SKAG/intent clusters', 'Ad rank and QS improvements', 'PMax with feed & creative'] },
              { title: 'Tracking & Bidding', desc: 'Measure correctly; bid for business goals.', bullets: ['CAPI/GA4 + conversions', 'TROAS/TCPA frameworks', 'Attribution sanity checks'] },
              { title: 'Creatives & Extensions', desc: 'Compelling copy and assets that win auctions.', bullets: ['Responsive search ads', 'Sitelinks/callouts/price', 'Ad customizers'] },
            ],
          },
          {
            label: 'App Install Campaigns',
            heading: 'App Install Campaigns',
            cards: [
              { title: 'UAC & ASA', desc: 'Scale installs with downstream event optimization.', bullets: ['Event mapping for ROAS', 'Creative iteration weekly', 'Store listings A/B tests'] },
              { title: 'Measurement', desc: 'Privacy-safe installs and cohorts.', bullets: ['SKAN v4+ schema', 'MMP integrations', 'Cohort LTV tracking'] },
              { title: 'Retention & Monetization', desc: 'Turn installs into revenue.', bullets: ['Onboarding funnels', 'Push/CRM playbooks', 'Ads/IAP mix guidance'] },
            ],
          },
          {
            label: 'Lead Generation',
            heading: 'Lead Generation',
            cards: [
              { title: 'Funnels & Offers', desc: 'High-intent landers with clear value props.', bullets: ['Form simplification', 'Trust & proof blocks', 'Speed & mobile first'] },
              { title: 'Audiences & Nurture', desc: 'Warm + cold mixes with automation.', bullets: ['Look-alikes & exclusions', 'Email/SMS sequences', 'CRM + webhook piping'] },
              { title: 'Compliance & QA', desc: 'Verified leads only.', bullets: ['Validation & dedupe', 'Geo/time routing', 'Spam prevention'] },
            ],
          },
          {
            label: 'Affiliate Marketing',
            heading: 'Affiliate Marketing',
            cards: [
              { title: 'Program Setup', desc: 'Attract, approve and activate partners.', bullets: ['Offer structure & payouts', 'Tracking links & pixels', 'Comms & enablement'] },
              { title: 'Recruit & Manage', desc: 'Grow top-performing partners.', bullets: ['Creator/influencer sourcing', 'Promo calendars', 'Fraud & compliance rules'] },
              { title: 'Reporting', desc: 'Transparent performance.', bullets: ['Partner leaderboards', 'SKU/offer ROAS', 'Weekly insights'] },
            ],
          },
          {
            label: 'E-Commerce Growth',
            heading: 'E-Commerce Growth',
            cards: [
              { title: 'Feed & Catalogs', desc: 'Perfect product data across channels.', bullets: ['Titles/attributes optimization', 'Merchant Center hygiene', 'Back-in-stock flows'] },
              { title: 'Conversion & AOV', desc: 'Raise CR and order value.', bullets: ['Upsells/cross-sells', 'Reviews & UGC', 'Checkout speedups'] },
              { title: 'Retention', desc: 'Repeat revenue engine.', bullets: ['Email/SMS segmentation', 'Loyalty & subscriptions', 'Win-back automations'] },
            ],
          },
        ],
      },
      {
        type: 'cta',
        heading: 'Get Your Digital Marketing Plan',
        sub: 'Channel mix, budgets and KPI projections for Google Ads, App, Lead Gen, Affiliate and E-commerce.',
        label: 'Get Plan',
        to: '/quote',
      },
    ],
  },

  // The two pages below carry only the original Home service-card wording.
  'conversion-optimization': {
    icon: Target,
    badge: 'Conversion Optimization',
    title: 'Conversion Optimization',
    tagline: 'Data-driven CRO strategies that maximize your conversion rates',
    quote: '/quote',
    heroImage: { src: U('photo-1460925895917-afdab827c52f', 800), alt: 'Conversion Optimization' },
    heroCta: { label: 'Get Custom Quote', to: '/quote' },
    blocks: [{ type: 'features', items: [{ title: 'A/B Testing' }, { title: 'UX Analysis' }, { title: 'Funnel Optimization' }, { title: 'Landing Pages' }] }],
  },
  'growth-marketing': {
    icon: Rocket,
    badge: 'Growth Marketing',
    title: 'Growth Marketing',
    tagline: 'End-to-end growth strategies that scale your business sustainably',
    quote: '/quote',
    heroImage: { src: U('photo-1559136555-9303baea8ebd', 800), alt: 'Growth Marketing' },
    heroCta: { label: 'Get Custom Quote', to: '/quote' },
    blocks: [{ type: 'features', items: [{ title: 'Growth Hacking' }, { title: 'Retention Strategies' }, { title: 'Viral Marketing' }, { title: 'Scaling Systems' }] }],
  },
}
