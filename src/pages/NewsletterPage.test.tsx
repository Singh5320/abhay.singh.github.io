import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it, vi } from 'vitest'
import { NewsletterPage } from './NewsletterPage'
import { newsletter } from '../config/newsletter'

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals() })

it('shows issue metadata and opens the archive without quick replies', async () => {
  vi.useFakeTimers()
  render(<MemoryRouter><NewsletterPage config={{
    ...newsletter, cadence: 'Monthly', issues: [
      { title: 'Earlier issue', date: '2026-10-01', url: '/writing/earlier', domain: 'My portfolio', readingTime: '6 min read' },
      { title: 'Latest issue', date: '2026-11-01', url: '/writing/latest', domain: 'My portfolio', readingTime: '5 min read' },
    ],
  }} /></MemoryRouter>)
  const thread = screen.getByRole('region', { name: 'Newsletter conversation' })
  for (let i = 0; i < 4; i++) await act(async () => { await vi.advanceTimersByTimeAsync(2500) })
  expect(within(thread).getByRole('link', { name: /Latest issue/ })).toHaveAttribute('href', '/writing/latest')
  expect(within(thread).getByText(/The latest issue came out on Nov 1, 2026/)).toBeVisible()
  expect(screen.queryByRole('group', { name: 'Quick replies' })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('link', { name: 'Show all' }))
  expect(screen.getByRole('heading', { name: 'All issues' })).toBeVisible()
  expect(screen.getByRole('link', { name: /Earlier issue/ })).toHaveAttribute('href', '/writing/earlier')
})

it('validates, prevents duplicate signup while pending, preserves failed input, and confirms successful requests', async () => {
  let complete!: (response: { ok: boolean }) => void
  const fetchSignup = vi.fn()
    .mockImplementationOnce(() => new Promise(resolve => { complete = resolve }))
    .mockResolvedValueOnce({ ok: true })
  vi.stubGlobal('fetch', fetchSignup)
  render(<MemoryRouter><NewsletterPage config={{
    ...newsletter, provider: { name: 'Example', endpoint: '/api/signup', requiresConfirmation: true },
  }} /></MemoryRouter>)
  const field = screen.getByRole('textbox', { name: 'Your email address' })
  const subscribe = screen.getByRole('button', { name: 'Subscribe' })
  fireEvent.change(field, { target: { value: 'invalid' } })
  fireEvent.click(subscribe)
  expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')
  expect(fetchSignup).not.toHaveBeenCalled()
  fireEvent.change(field, { target: { value: 'visitor@example.com' } })
  fireEvent.click(subscribe)
  expect(subscribe).toBeDisabled()
  fireEvent.submit(subscribe.closest('form')!)
  expect(fetchSignup).toHaveBeenCalledTimes(1)
  expect(fetchSignup.mock.calls[0][1].body).toBe('{"email":"visitor@example.com"}')
  await act(async () => { complete({ ok: false }) })
  expect(screen.getByRole('alert')).toHaveTextContent('Please try again')
  expect(field).toHaveValue('visitor@example.com')
  fireEvent.click(subscribe)
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Check your inbox'))
  expect(field).toHaveValue('')
  expect(screen.getByRole('region', { name: 'Newsletter conversation' })).not.toHaveTextContent('visitor@example.com')
})

it('offers hosted signup as a link and keeps signup unavailable without a provider', () => {
  const { rerender } = render(<MemoryRouter><NewsletterPage /></MemoryRouter>)
  expect(screen.queryByRole('button', { name: 'Subscribe' })).not.toBeInTheDocument()
  expect(screen.getByText('No newsletter issues have been published yet.')).toBeVisible()
  rerender(<MemoryRouter><NewsletterPage config={{ ...newsletter, provider: { name: 'Example', signupUrl: 'https://example.com/subscribe' } }} /></MemoryRouter>)
  expect(screen.getByRole('link', { name: 'Subscribe on Example' })).toHaveAttribute('href', 'https://example.com/subscribe')
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
})
