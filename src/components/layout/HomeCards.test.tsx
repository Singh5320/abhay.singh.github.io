import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { contact } from '../../config/homeCards'
import { ContactTile } from './ContactTile'
import { PhotosTile } from './PhotosTile'

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks() })

it('opens the configured contact destinations and exports the contact fields', async () => {
  const user = userEvent.setup()
  render(<ContactTile details={{ ...contact, email: 'abhay@example.com', x: 'https://x.com/example' }} />)
  expect(screen.getByRole('link', { name: 'mail' })).toHaveAttribute('href', 'mailto:abhay@example.com?subject=Hello%20from%20your%20portfolio.')
  expect(screen.getByRole('link', { name: 'linkedin' })).toHaveAttribute('href', contact.linkedin)
  expect(screen.getByRole('link', { name: 'x' })).toHaveAttribute('href', 'https://x.com/example')
  const save = screen.getByRole('link', { name: 'save' })
  expect(save).toHaveAttribute('download', 'abhay-singh.vcf')
  const card = decodeURIComponent(save.getAttribute('href')!.split(',')[1])
  expect(card.split('\r\n')).toEqual([
    'BEGIN:VCARD', 'VERSION:3.0', 'N:Singh;Abhay;;;', 'FN:Abhay Singh',
    'EMAIL;TYPE=INTERNET:abhay@example.com', `URL:${contact.linkedin}`, 'URL:https://x.com/example', 'END:VCARD', '',
  ])
  await user.tab()
  expect(screen.getByRole('link', { name: 'mail' })).toHaveFocus()
  expect(screen.queryByRole('button', { name: 'Copy email address' })).not.toBeInTheDocument()
})

it('cycles photos, pauses for hover or details, and keeps the controls independent', () => {
  vi.useFakeTimers()
  render(<PhotosTile photos={[
    { src: 'one.jpg', alt: 'First image', location: 'First location', caption: 'First caption', date: '2026-01-02' },
    { src: 'two.jpg', alt: 'Second image', location: 'Second location' },
  ]} />)
  const gallery = screen.getByRole('region', { name: 'Photos' })
  const advanceTime = () => act(() => vi.advanceTimersByTime(6500))
  const first = () => expect(within(gallery).getByRole('button', { name: 'First location' })).toBeVisible()
  const second = () => expect(within(gallery).getByRole('button', { name: 'Second location' })).toBeVisible()
  const next = screen.getByRole('button', { name: 'Show next photo' })
  fireEvent.click(next); second()
  fireEvent.click(next); first()
  fireEvent.mouseEnter(gallery)
  advanceTime(); first()
  fireEvent.mouseLeave(gallery)
  const info = screen.getByRole('button', { name: 'First location' })
  fireEvent.click(info)
  expect(screen.getByText('First caption')).toBeVisible()
  expect(screen.getByText('2026-01-02')).toBeVisible()
  advanceTime(); first()
  fireEvent.keyDown(info, { key: 'Escape' })
  expect(info).toHaveFocus()
  expect(info).toHaveAttribute('aria-expanded', 'false')
  fireEvent.blur(info)
  expect(screen.queryByRole('button', { name: 'Pause slideshow' })).not.toBeInTheDocument()
  advanceTime(); second()
})
