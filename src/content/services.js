// Service list for navigation. Labels match the Admontra header dropdown.
export const services = [
  { slug: 'search-arbitrage', icon: 'search', title: 'Search Arbitrage', quote: '/searcharbitragesquote' },
  { slug: 'social-media-marketing', icon: 'share', title: 'Social Media Marketing', quote: '/socialmediamarketingquote' },
  { slug: 'monetisation', icon: 'coins', title: 'Monetisation Solutions', quote: '/monetisationquote' },
  { slug: 'digitalmarketing', icon: 'rocket', title: 'Digital Marketing', quote: '/quote' },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
