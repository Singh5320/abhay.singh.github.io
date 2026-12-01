type LinkedInPost = { url: string; title: string; excerpt?: string; date?: string }

// Snapshot of Abhay Singh's LinkedIn Posts tab, newest first.
export const linkedInPosts: readonly LinkedInPost[] = [
  {
    url: 'https://lnkd.in/p/gGSwXdN4',
    title: 'Your next growth feature might be a better service guarantee.',
    excerpt: 'An Urban Company experiment to test whether preventing service failures can improve repeat bookings and contribution profit.',
  },
  {
    url: 'https://lnkd.in/p/gutnDyHk',
    title: '10,000 people used your feature. So what?',
    excerpt: 'How I’d use an A/B test to find out whether feature adoption led to more successful tasks and better retention.',
  },
  {
    url: 'https://lnkd.in/p/gzf7HUku',
    title: 'Sometimes your strongest product feature is lower operating cost.',
    excerpt: 'A Delhivery analysis on reducing failed delivery attempts and measuring contribution per successful delivery.',
  },
  {
    url: 'https://lnkd.in/p/g5_NJ_5R',
    title: 'What if your best salesperson wasn’t human?',
    excerpt: 'How I’d test whether BigCommerce’s shopping agent helps customers make better decisions and improves merchant economics.',
  },
  {
    url: 'https://lnkd.in/p/gyf6YnjF',
    title: 'What if the best cart-recovery message is no message?',
    excerpt: 'A Klaviyo experiment to learn when reassurance, selective discounts, or silence create the most incremental profit.',
  },
]

export function parseLinkedInFeed(payload: unknown): LinkedInPost[] {
  if (!payload || typeof payload !== 'object' || !('posts' in payload) || !Array.isArray(payload.posts)) {
    throw new Error('Invalid LinkedIn feed')
  }
  return payload.posts.slice(0, 5).map((post: unknown) => {
    if (!post || typeof post !== 'object' || !('url' in post) || !('title' in post)
      || typeof post.url !== 'string' || typeof post.title !== 'string' || !post.title.trim()) {
      throw new Error('Invalid LinkedIn post')
    }
    const url = new URL(post.url)
    if (url.protocol !== 'https:' || url.origin !== 'https://www.linkedin.com'
      || !/^\/feed\/update\/urn:li:(share|ugcPost):\d+\/$/.test(url.pathname)) {
      throw new Error('Invalid LinkedIn post URL')
    }
    return {
      url: url.href,
      title: post.title,
      excerpt: 'excerpt' in post && typeof post.excerpt === 'string' ? post.excerpt : undefined,
      date: 'date' in post && typeof post.date === 'string' ? post.date : undefined,
    }
  })
}
