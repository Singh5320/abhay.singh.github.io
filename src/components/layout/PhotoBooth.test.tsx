import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { PhotoBooth } from './PhotoBooth'

const stop = vi.fn()
const track = { stop, addEventListener: vi.fn(), removeEventListener: vi.fn() }
const stream = { getTracks: () => [track], getVideoTracks: () => [track] }
const getUserMedia = vi.fn()
const drawImage = vi.fn()
const scale = vi.fn()
const context = { filter: '', drawImage, scale, translate: vi.fn(), setTransform: vi.fn(), fillText: vi.fn() }

beforeEach(() => {
  vi.useFakeTimers()
  vi.clearAllMocks()
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia } })
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value(this: HTMLDialogElement) { this.setAttribute('open', '') } },
    close: { configurable: true, value(this: HTMLDialogElement) { this.removeAttribute('open') } },
  })
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/jpeg;base64,cGhvdG8=')
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
  vi.useRealTimers()
  Reflect.deleteProperty(navigator, 'mediaDevices')
  getUserMedia.mockReset()
})

async function click(target: HTMLElement) {
  await act(async () => { fireEvent.click(target) })
}

it('retries denied access, captures repeated filtered photos, resets, and closes cleanly', async () => {
  getUserMedia.mockRejectedValueOnce({ name: 'NotAllowedError' }).mockResolvedValue(stream)
  render(<PhotoBooth />)
  const tile = screen.getByRole('button', { name: 'Photo Booth' })
  expect(getUserMedia).not.toHaveBeenCalled()
  await click(tile)
  expect(screen.getByRole('alert')).toHaveTextContent('Camera access was blocked')
  await click(screen.getByRole('button', { name: 'Try again' }))
  expect(getUserMedia).toHaveBeenLastCalledWith({ video: { facingMode: 'user' }, audio: false })
  const preview = screen.getByLabelText('Mirrored camera preview')
  Object.defineProperties(preview, {
    videoWidth: { value: 1280 }, videoHeight: { value: 720 },
    clientWidth: { value: 400 }, clientHeight: { value: 300 },
  })
  const effects = screen.getByRole('combobox', { name: 'Effects' })
  fireEvent.change(effects, { target: { value: 'Sepia' } })
  expect(preview).toHaveStyle('--booth-effect: sepia(1)')
  const shutter = screen.getByRole('button', { name: 'Take photo' })
  for (let photo = 1; photo <= 2; photo++) {
    if (photo === 2) {
      expect(context.filter).toBe('sepia(1)')
      fireEvent.change(effects, { target: { value: 'Heart Halo' } })
      expect(screen.getByText('💖')).toBeInTheDocument()
    }
    await click(shutter)
    expect(shutter).toBeDisabled()
    for (const count of [3, 2, 1]) {
      expect(screen.getByRole('status')).toHaveTextContent(String(count))
      await act(async () => { await vi.advanceTimersByTimeAsync(1000) })
    }
    expect(screen.getByRole('link', { name: `Download photo ${photo}` })).toHaveAttribute('download', `photo-booth-${photo}.jpg`)
  }
  expect(context.fillText).toHaveBeenCalledWith('💖', 480, 108)
  expect(scale).toHaveBeenCalledWith(-1, 1)
  expect(drawImage).toHaveBeenCalledWith(preview, 160, 0, 960, 720, 0, 0, 960, 720)
  await click(screen.getByRole('button', { name: 'Reset' }))
  expect(effects).toHaveValue('Normal')
  expect(screen.queryByRole('link', { name: /Download photo/ })).toBeNull()
  expect(stop).not.toHaveBeenCalled()
  await click(shutter)
  await click(screen.getByRole('button', { name: 'Done' }))
  await act(async () => { await vi.advanceTimersByTimeAsync(3500) })
  expect(drawImage).toHaveBeenCalledTimes(2)
  expect(stop).toHaveBeenCalledTimes(1)
  expect(tile).toHaveFocus()
  await click(tile)
  expect(screen.getByRole('combobox', { name: 'Effects' })).toHaveValue('Normal')
  expect(screen.getByText(/Your photos will appear here/)).toBeVisible()
})

it('stops a late stream after Escape and releases an active stream on navigation', async () => {
  let grant!: (value: typeof stream) => void
  getUserMedia.mockReturnValueOnce(new Promise(resolve => { grant = resolve })).mockResolvedValue(stream)
  const view = render(<PhotoBooth />)
  const tile = screen.getByRole('button', { name: 'Photo Booth' })
  await click(tile)
  expect(screen.getByRole('status')).toHaveTextContent('Waiting for your camera')
  fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }))
  await act(async () => { grant(stream) })
  expect(stop).toHaveBeenCalledTimes(1)
  await click(tile)
  view.unmount()
  expect(stop).toHaveBeenCalledTimes(2)
})
