import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, expect, it, vi } from 'vitest'
import { OfficeHoursTile } from './OfficeHoursTile'
import { SearchProvider, SearchTile } from './PortfolioSearch'
import { officeHours } from '../../config/officeHours'

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks() })

it('opens search globally, ranks matches, navigates with keys, and restores focus', () => {
  vi.useFakeTimers()
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value(this: HTMLDialogElement) { this.setAttribute('open', '') } },
    close: { configurable: true, value(this: HTMLDialogElement) { this.removeAttribute('open') } },
  })
  function CurrentRoute() { return <p>{useLocation().pathname}{useLocation().search}</p> }
  try {
    render(<MemoryRouter initialEntries={['/about']}><SearchProvider><SearchTile /><button>Previous focus</button><CurrentRoute /></SearchProvider></MemoryRouter>)
    const previous = screen.getByRole('button', { name: 'Previous focus' })
    previous.focus()
    fireEvent.keyDown(window, { ctrlKey: true, key: 'k' })
    const dialog = screen.getByRole('dialog')
    const search = within(dialog).getByRole('combobox')
    expect(search).toHaveFocus()
    expect(within(dialog).getByRole('listbox', { name: 'Quick links' })).toBeVisible()
    fireEvent.change(search, { target: { value: 'zqxj' } })
    expect(within(dialog).getByText('No results found.')).toBeVisible()
    fireEvent(dialog, new Event('cancel', { cancelable: true }))
    act(() => { vi.advanceTimersByTime(160) })
    expect(previous).toHaveFocus()
    fireEvent.click(screen.getByRole('button', { name: 'Search the site' }))
    fireEvent.change(search, { target: { value: 'Doc Check' } })
    expect(within(dialog).getAllByRole('option')[0]).toHaveTextContent('Doc Check')
    fireEvent.keyDown(search, { key: 'ArrowDown' })
    fireEvent.keyDown(search, { key: 'ArrowUp' })
    fireEvent.keyDown(search, { key: 'Enter' })
    expect(screen.getByText('/projects?project=doc.check')).toBeVisible()
  } finally {
    cleanup()
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
  }
})

it('renders the Kolkata date and expands only configured availability', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-11-30T21:00:00Z'))
  const { rerender } = render(<OfficeHoursTile />)
  expect(screen.getByText('Tuesday')).toBeVisible()
  expect(screen.getByText('1')).toBeVisible()
  expect(screen.getByRole('link', { name: 'Let’s connect over chai' })).toHaveAttribute('href', expect.stringContaining('mailto:'))
  const bookingUrl = 'https://example.com/booking'
  rerender(<OfficeHoursTile config={{ ...officeHours, bookingUrl }} />)
  expect(screen.getByText('No slots available this week')).toBeVisible()
  rerender(<OfficeHoursTile config={{ ...officeHours, bookingUrl, available: true }} />)
  expect(screen.getByRole('link', { name: 'Open booking page' })).toHaveAttribute('href', bookingUrl)
  const trigger = screen.getByRole('button', { name: /Open slot/ })
  trigger.focus()
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute('aria-expanded', 'true')
  expect(trigger).toHaveFocus()
  const link = screen.getByRole('link', { name: 'Book it' })
  expect(link).toHaveAttribute('href', bookingUrl)
  fireEvent.keyDown(link, { key: 'Escape' })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  expect(trigger).toHaveFocus()
})
