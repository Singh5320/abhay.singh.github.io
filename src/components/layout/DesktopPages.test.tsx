import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { App } from '../../app/App'

it('opens a deep-linked About note and navigates between shareable notes', async () => {
  const user=userEvent.setup()
  render(<MemoryRouter initialEntries={['/about#engineering']}><App /></MemoryRouter>)
  expect(screen.getByRole('link',{name:/The engineer in me/})).toHaveAttribute('aria-current', 'location')
  const next = screen.getByRole('link',{name:/Beyond product/})
  expect(next).toHaveAttribute('href', '/about#beyond-product')
  await user.click(next)
  expect(next).toHaveAttribute('aria-current', 'location')
  expect(screen.getByRole('link',{name:'Let’s talk.'})).toHaveAttribute('href','https://www.linkedin.com/in/abhay-singh-b48317224/')
})

it('shows the scanline experiment in the appropriate category and view', async () => {
  const user=userEvent.setup()
  render(<MemoryRouter initialEntries={['/products']}><App /></MemoryRouter>)
  await user.click(screen.getByRole('button',{name:/Experiments/}))
  expect(screen.getByRole('heading',{name:'Experiments'})).toBeVisible()
  await user.click(screen.getByRole('button',{name:'List view'}))
  expect(screen.getByRole('button',{name:'List view'})).toHaveAttribute('aria-pressed','true')
  expect(screen.getByRole('img', { name: /Steve Jobs rendered/ })).toBeVisible()
  await user.click(screen.getByRole('button', { name: /Products/ }))
  expect(screen.getByText('No products added yet.')).toBeVisible()
})

it('switches theme and bounds board zoom', async () => {
  const user=userEvent.setup()
  render(<MemoryRouter initialEntries={['/experience']}><App /></MemoryRouter>)
  await user.click(screen.getByRole('button',{name:'Switch to light mode'}))
  expect(screen.getByRole('button',{name:'Switch to dark mode'})).toBeVisible()
  await user.click(screen.getByRole('button',{name:'Zoom out'}))
  expect(screen.getByRole('button',{name:'Zoom out'})).toBeDisabled()
  expect(screen.getByText('75%')).toBeVisible()
})
