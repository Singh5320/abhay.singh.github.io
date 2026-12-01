const api = 'https://api.linkedin.com/rest/posts'
const postId = /^urn:li:(share|ugcPost):\d+$/

function preview(post) {
  const [first = '', ...rest] = (post.commentary ?? '').split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  const shorten = (text, length) => text.length > length ? text.slice(0, length - 1).trimEnd() + '…' : text
  const timestamp = post.publishedAt ?? post.createdAt
  return {
    url: 'https://www.linkedin.com/feed/update/' + post.id + '/',
    title: shorten(first, 120) || 'LinkedIn post',
    excerpt: shorten(rest.join(' '), 180) || undefined,
    date: Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : undefined,
  }
}

export default {
  async fetch(request, env) {
    const headers = {
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': env.PORTFOLIO_ORIGIN ?? '',
      Vary: 'Origin',
    }
    if (new URL(request.url).pathname !== '/posts') return new Response(null, { status: 404 })
    if (request.method !== 'GET') return new Response(null, { status: 405, headers })
    const origin = request.headers.get('Origin')
    if (origin && origin !== env.PORTFOLIO_ORIGIN) return new Response(null, { status: 403, headers })
    if (!env.LINKEDIN_ACCESS_TOKEN || !/^urn:li:person:[\w-]+$/.test(env.LINKEDIN_AUTHOR_URN ?? '') || !/^\d{6}$/.test(env.LINKEDIN_VERSION ?? '')) {
      return new Response(null, { status: 503, headers })
    }

    const posts = new Map()
    const signal = AbortSignal.timeout(6500)
    try {
      let start = 0
      while (posts.size < 5) {
        const url = new URL(api)
        url.search = new URLSearchParams({
          q: 'author', author: env.LINKEDIN_AUTHOR_URN, sortBy: 'CREATED', viewContext: 'READER', count: '25', start: String(start),
        }).toString()
        const response = await fetch(url, {
          redirect: 'error', signal,
          headers: {
            Authorization: 'Bearer ' + env.LINKEDIN_ACCESS_TOKEN,
            'LinkedIn-Version': env.LINKEDIN_VERSION,
            'X-Restli-Protocol-Version': '2.0.0',
            'X-RestLi-Method': 'FINDER',
          },
        })
        if (!response.ok) return new Response(null, { status: 502, headers })
        const body = await response.json()
        for (const post of body.elements) {
          if (post.author === env.LINKEDIN_AUTHOR_URN && post.visibility === 'PUBLIC' && post.lifecycleState === 'PUBLISHED' && postId.test(post.id)) {
            posts.set(post.id, preview(post))
            if (posts.size === 5) break
          }
        }
        const next = body.paging?.links?.find(link => link.rel === 'next')
        if (!next) break
        const nextStart = Number(new URL(next.href, api).searchParams.get('start'))
        if (!Number.isSafeInteger(nextStart) || nextStart <= start) break
        start = nextStart
      }
      return Response.json({ posts: [...posts.values()] }, { headers })
    } catch {
      return new Response(null, { status: 502, headers })
    }
  },
}
