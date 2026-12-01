export const navigation = [
  { path: '/', label: 'Home' },
  { path: '/case-studies', label: 'Case Studies' },
  { path: '/products', label: 'Products' },
  { path: '/experience', label: 'Experience' },
  { path: '/writing', label: 'Writing' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/newsletter', label: 'Newsletter' },
  { path: '/books', label: 'Books' },
] as const

export const mainNavigation = ['/', '/about', '/writing', '/projects', '/newsletter'].map(
  path => navigation.find(item => item.path === path)!,
)
