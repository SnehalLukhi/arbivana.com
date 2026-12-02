import QuoteLayout from '../components/QuoteLayout'

const fields = [
  { name: 'name', label: 'Your Name', required: true },
  { name: 'email', label: 'Email', type: 'email', kind: 'email', required: true },
  { name: 'website', label: 'Website / App URL', kind: 'url', full: true },
  { name: 'budget', label: 'Estimated Monthly Budget', as: 'select', options: ['Less than $2k', '$2k - $5k', '$5k - $15k', 'Above $15k'] },
  { name: 'goal', label: 'Primary Goal (ROAS, leads, sales)' },
  { name: 'message', label: 'Tell us about your audience, product, and current marketing', as: 'textarea', full: true },
]

const chips = {
  name: 'channels',
  label: 'Channels of Interest',
  options: ['Paid Ads (Google/Meta)', 'SEO', 'CRO/Experimentation', 'Affiliate/Partnerships', 'Analytics/Attribution'],
}

const included = [
  'Account & analytics audit (GA4/GTM)',
  'Paid & SEO opportunity sizing',
  'CRO test plan with prioritisation',
  'Affiliate monetisation roadmap',
  'Projected KPIs & timeline',
]

const Quote = () => (
  <QuoteLayout
    hero={{
      eyebrow: 'Free Quote',
      title: 'Request a Growth',
      accentWord: 'Quote',
      text: "Tell us about your digital marketing and monetisation goals. We'll send a tailored plan, timeline, and pricing.",
    }}
    includedTitle="What's included"
    included={included}
    form={{
      formId: 'quote_general',
      fields,
      chips,
      submitLabel: 'Request Quote',
      successTitle: 'Quote request is ready',
      note: 'We respond within 24 hours. No spam.',
    }}
  />
)

export default Quote
