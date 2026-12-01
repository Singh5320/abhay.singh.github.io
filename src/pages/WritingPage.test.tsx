import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it, vi } from 'vitest'
import { App } from '../app/App'

vi.mock('../config/writing', async importOriginal => {
  const actual = await importOriginal<typeof import('../config/writing')>()
  const shared = { excerpt: 'Test excerpt', readingTime: '5 min read' }
  return {
    ...actual,
    writing: {
      posts: [
        { ...shared, title: 'Earlier article', date: '2024-02-01', category: 'Growth', url: 'https://example.com/earlier' },
        { ...shared, title: 'Latest article', date: '2026-02-01', category: 'Product Strategy', slug: 'latest', body: ['Local article body.'] },
        { ...shared, title: 'Recent article', date: '2025-02-01', category: 'Growth', url: 'https://example.com/recent' },
      ],
      newsletterUrl: 'https://example.com/subscribe',
      archiveHighlight: { quote: 'Test archive quote', source: 'https://example.com/earlier' },
    },
  }
})

it('filters only the archive by keyboard, restores all years, and opens the article destinations', async () => {
  const user = userEvent.setup()
  render(<MemoryRouter initialEntries={['/writing']}><App /></MemoryRouter>)
  const featured = within(screen.getByRole('region', { name: 'Featured articles' }))
  const archive = within(screen.getByRole('region', { name: 'Everything' }))
  const all = screen.getByRole('button', { name: 'All 3' })
  const growth = screen.getByRole('button', { name: 'Growth 2' })
  const latest = featured.getByRole('link', { name: /latest article/i })
  expect(archive.getAllByRole('heading', { level: 3 }).map(heading => heading.textContent)).toEqual(['2026', '2025', '2024'])
  expect(all).toHaveAttribute('aria-pressed', 'true')
  while (document.activeElement !== all) {
    await user.tab()
    if (document.activeElement === document.body) throw new Error('The All filter is missing from the tab order')
  }
  await user.tab()
  expect(growth).toHaveFocus()
  await user.keyboard(' ')
  expect(growth).toHaveAttribute('aria-pressed', 'true')
  expect(archive.getByRole('status')).toHaveTextContent('2 of 3 articles')
  expect(archive.queryByRole('heading', { name: '2026' })).toBeNull()
  expect(featured.getByRole('link', { name: /latest article/i })).toBe(latest)
  expect(featured.getByRole('link', { name: /test archive quote/i })).toHaveAttribute('href', 'https://example.com/earlier')
  expect(archive.getByRole('link', { name: /recent article/i })).toHaveAttribute('href', 'https://example.com/recent')
  await user.tab({ shift: true })
  await user.keyboard('{Enter}')
  expect(archive.getByRole('status')).toHaveTextContent('3 articles')
  expect(archive.getByRole('heading', { name: '2026' })).toBeVisible()
  expect(latest).toHaveAttribute('href', '/writing/latest')
  await user.click(latest)
  expect(screen.getByRole('heading', { level: 1, name: 'Latest article' })).toBeVisible()
  expect(screen.getByText('Local article body.')).toBeVisible()
  expect(screen.getByRole('link', { name: 'Writing' })).toHaveAttribute('aria-current', 'page')

  const intent = new URL(screen.getByRole('link', { name: 'Post on X' }).getAttribute('href')!)
  expect(intent.origin + intent.pathname).toBe('https://x.com/intent/post')
  expect(intent.searchParams.get('text')).toBe('Latest article')
  const articleUrl = new URL(intent.searchParams.get('url')!)
  expect(articleUrl.hash).toBe('#/writing/latest')
  await user.click(screen.getByRole('button', { name: 'Copy link' }))
  expect(await navigator.clipboard.readText()).toBe(articleUrl.href)
  expect(screen.getByRole('status')).toHaveTextContent('Link copied.')

  const related = within(screen.getByRole('region', { name: 'Keep reading' }))
  expect(related.queryByRole('link', { name: /latest article/i })).toBeNull()
  expect(related.getByRole('link', { name: /recent article/i })).toHaveAttribute('href', 'https://example.com/recent')
  expect(related.getByRole('link', { name: /subscribe/i })).toHaveAttribute('href', 'https://example.com/subscribe')
  const allArticles = related.getByRole('link', { name: 'All 3 articles' })
  expect(allArticles).toHaveAttribute('href', '/writing#everything')
  await user.click(allArticles)
  expect(await screen.findByRole('heading', { name: 'Everything' })).toHaveFocus()
})
