export const brand = {
  name: 'Clickvorix',
  domain: 'clickvorix.com',
  email: 'info@clickvorix.com',
  tagline: 'Turn clicks into customers',
  address: 'Updating soon',
  hours: [
    { days: 'Monday to Friday', time: '9:00 to 18:00' },
    { days: 'Saturday', time: '10:00 to 16:00' },
  ],
  demoNote:
    'Demo only: this form validates in your browser and does not send your details anywhere.',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/service', children: true },
  { label: 'Career', to: '/career/career-openings' },
  { label: 'Contact', to: '/contact' },
]
