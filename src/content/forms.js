const budget = {
  name: 'budget', label: 'Estimated monthly budget', type: 'select',
  options: ['Not sure yet', 'Starting out', 'Moderate', 'Substantial', 'Prefer to discuss on a call'],
}

const consent = {
  name: 'consent', type: 'checkbox', required: true,
  label: 'I understand this is a demo form and nothing is sent anywhere.',
}

export const contactFields = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel', half: true },
  { name: 'website', label: 'Website (optional)', type: 'url', placeholder: 'example.com', half: true },
  {
    name: 'topic', label: 'What do you need help with?', type: 'select', required: true,
    options: ['Free growth audit', 'Search arbitrage', 'Social media marketing', 'Monetisation solutions', 'Digital marketing', 'Something else'],
  },
  { name: 'message', label: 'Tell us about your goals', type: 'textarea', required: true, minLength: 20, maxLength: 1500, rows: 5 },
  consent,
]

const base = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'company', label: 'Company or project', type: 'text', required: true, autoComplete: 'organization', half: true },
  { name: 'website', label: 'Website or app URL', type: 'url', placeholder: 'example.com', half: true },
]

export const quoteConfigs = {
  general: {
    title: 'Request a growth quote',
    intro: 'Tell us what you are trying to grow and where you are stuck. We will come back with a plan shaped around your goals, not a template.',
    included: ['Review of your current acquisition and tracking', 'Channel and test plan for your goal', 'Monetisation opportunities for your audience', 'Scope and engagement options, discussed openly'],
    fields: [
      ...base,
      budget,
      { name: 'goal', label: 'Primary goal', type: 'select', required: true, half: true, options: ['More qualified leads', 'More online sales', 'Better revenue per visitor', 'Clearer measurement', 'Not sure yet'] },
      { name: 'channels', label: 'Channels of interest', type: 'chips', options: ['Paid search', 'Paid social', 'Search arbitrage', 'SEO and content', 'Conversion testing', 'Affiliate and partnerships', 'Analytics'] },
      { name: 'message', label: 'Anything else we should know?', type: 'textarea', required: true, minLength: 20, maxLength: 1500, rows: 4 },
      consent,
    ],
  },
  search: {
    title: 'Plan your search arbitrage test',
    intro: 'Share how you get traffic and what you want from monetisation. We will outline a careful first test with budget and stop rules agreed up front.',
    included: ['Topic and campaign direction', 'Landing page and tracking approach', 'Traffic quality guardrails', 'Starter budget logic and stop rules'],
    fields: [
      ...base,
      { name: 'traffic', label: 'Traffic source', type: 'select', required: true, half: true, options: ['I own a site or app with traffic', 'I buy traffic already', 'I need traffic sourced for me', 'Not sure yet'] },
      budget,
      { name: 'verticals', label: 'Topics or verticals of interest', type: 'chips', options: ['Finance', 'Travel', 'Education', 'Health and wellness', 'Shopping', 'Auto', 'Home services', 'Not decided'] },
      { name: 'message', label: 'Tell us about your setup and goals', type: 'textarea', required: true, minLength: 20, maxLength: 1500, rows: 4 },
      consent,
    ],
  },
  social: {
    title: 'Plan your social campaigns',
    intro: 'Tell us about your offer and audience. We will suggest platforms, creative angles and a testing plan that fits your budget.',
    included: ['Platform and audience recommendations', 'Creative angle ideas to test first', 'Pixel and conversion event review', 'Paid and organic split proposal'],
    fields: [
      ...base,
      { name: 'platforms', label: 'Platforms of interest', type: 'chips', options: ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube', 'X', 'Pinterest', 'Not sure yet'] },
      { name: 'goal', label: 'Main objective', type: 'select', required: true, half: true, options: ['Sales', 'Leads', 'App installs', 'Brand awareness', 'Community growth'] },
      budget,
      { name: 'message', label: 'Describe your offer and audience', type: 'textarea', required: true, minLength: 20, maxLength: 1500, rows: 4 },
      consent,
    ],
  },
  monetisation: {
    title: 'Map your monetisation options',
    intro: 'Tell us about your audience and what already earns. We will outline layers that could fit without damaging the experience.',
    included: ['Audience and revenue review', 'Ranked monetisation options', 'Placement and funnel ideas', 'Tracking approach per revenue stream'],
    fields: [
      ...base,
      { name: 'platformType', label: 'What do you run?', type: 'select', required: true, half: true, options: ['Content site or blog', 'Community or forum', 'Mobile app', 'Web tool or SaaS', 'Video or podcast', 'Other'] },
      { name: 'current', label: 'Current revenue sources', type: 'chips', options: ['Display ads', 'Affiliate links', 'Sponsorships', 'Subscriptions', 'Product sales', 'None yet'] },
      budget,
      { name: 'message', label: 'Tell us about your audience', type: 'textarea', required: true, minLength: 20, maxLength: 1500, rows: 4 },
      consent,
    ],
  },
}

export const careerFields = (roles) => [
  { name: 'position', label: 'Role', type: 'select', required: true, options: roles },
  { name: 'name', label: 'Full name', type: 'text', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', half: true },
  { name: 'portfolio', label: 'Portfolio or profile link (optional)', type: 'url', placeholder: 'example.com/you', half: true },
  { name: 'resume', label: 'Resume (PDF or Word, optional)', type: 'file', accept: '.pdf,.doc,.docx', maxMB: 5 },
  { name: 'message', label: 'Why this role?', type: 'textarea', required: true, minLength: 30, maxLength: 1500, rows: 5 },
  consent,
]

export const newsletterFields = [
  { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email', hideLabel: true, placeholder: 'you@company.com' },
]
