import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { App } from '../../app/App'

it('switches between About notes', async () => {
  const user=userEvent.setup()
  render(<MemoryRouter initialEntries={['/about']}><App /></MemoryRouter>)
  await user.click(screen.getByRole('button',{name:/Background.*Education/}))
  expect(screen.getByRole('heading',{name:'Background'})).toBeVisible()
  expect(screen.getByText('Education and career background will be added here.')).toBeVisible()
})

it('changes project categories and view without inventing entries', async () => {
  const user=userEvent.setup()
  render(<MemoryRouter initialEntries={['/products']}><App /></MemoryRouter>)
  await user.click(screen.getByRole('button',{name:/Experiments/}))
  expect(screen.getByRole('heading',{name:'Experiments'})).toBeVisible()
  await user.click(screen.getByRole('button',{name:'List view'}))
  expect(screen.getByRole('button',{name:'List view'})).toHaveAttribute('aria-pressed','true')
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
