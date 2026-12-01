import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HashRouter, MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('portfolio navigation', () => {
  it('opens the full Experience board from Home without highlighting Projects', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><App /></MemoryRouter>)
    expect(within(screen.getByRole('region', { name: 'Career timeline' })).getAllByRole('listitem')).toHaveLength(14)
    await user.click(screen.getByRole('link', { name: 'View all 14 roles' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Experience' })).toBeVisible()
    const nav = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    expect(nav.getByRole('link', { name: 'Projects' })).not.toHaveClass('bg-soft')
    expect(within(screen.getByRole('region', { name: 'Career timeline' })).getAllByRole('listitem')).toHaveLength(14)
  })
  it('shows the five main destinations and maintains active links, titles, and focus', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><App /></MemoryRouter>)
    const nav = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    expect(nav.getAllByRole('link').map(link => link.textContent)).toEqual(['Home', 'About', 'Writing', 'Projects', 'Newsletter'])
    for (const label of ['About', 'Writing', 'Projects', 'Newsletter', 'Home']) {
      await user.click(nav.getByRole('link', { name: label }))
      expect(screen.getByRole('heading', { level: 1, name: label === 'About' ? 'A little about me.' : label === 'Writing' ? 'Notes on product, business, and building things.' : label === 'Newsletter' ? 'Abhay Singh · Newsletter' : label })).toBeVisible()
      expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page')
      expect(document.title).toBe(label === 'About' ? 'About Abhay Singh' : `${label} | Product Management Portfolio`)
      expect(screen.getByRole('main')).toHaveFocus()
    }
  })

  it('opens a shared hash link directly and after remounting', () => {
    window.history.replaceState(null, '', '/portfolio/#/case-studies')
    const view = render(<HashRouter><App /></HashRouter>)
    expect(screen.getByRole('heading', { level: 1, name: 'Case Studies' })).toBeVisible()
    view.unmount()
    render(<HashRouter><App /></HashRouter>)
    expect(screen.getByRole('heading', { level: 1, name: 'Case Studies' })).toBeVisible()
    window.history.replaceState(null, '', '/')
  })

  it('lets keyboard users skip navigation without changing the route', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter initialEntries={['/writing']}><App /></MemoryRouter>)
    await user.tab()
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('main')).toHaveFocus()
    expect(screen.getByRole('heading', { level: 1, name: 'Notes on product, business, and building things.' })).toBeVisible()
  })

  it('offers recovery from unknown URLs', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter initialEntries={['/missing']}><App /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'Return home' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeVisible()
  })
})
