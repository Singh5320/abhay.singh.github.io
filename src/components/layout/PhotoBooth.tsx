import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import './PhotoBooth.css'

const effects = {
  Normal: 'none',
  'Black & White': 'grayscale(1)',
  Sepia: 'sepia(1)',
  'High Contrast': 'contrast(1.6)',
  'Puppy Paws': 'none',
  'Heart Halo': 'none',
  'Star Sparkles': 'none',
}
type Effect = keyof typeof effects

const stickers: Partial<Record<Effect, readonly { icon: string; x: number; y: number; size: number }[]>> = {
  'Puppy Paws': [
    { icon: '🐶', x: 50, y: 22, size: 19 },
    { icon: '🐾', x: 15, y: 82, size: 10 },
    { icon: '🐾', x: 85, y: 82, size: 10 },
  ],
  'Heart Halo': [
    { icon: '💗', x: 27, y: 24, size: 11 },
    { icon: '💖', x: 50, y: 15, size: 14 },
    { icon: '💗', x: 73, y: 24, size: 11 },
  ],
  'Star Sparkles': [
    { icon: '✨', x: 17, y: 23, size: 14 },
    { icon: '🌟', x: 83, y: 21, size: 13 },
    { icon: '✨', x: 79, y: 78, size: 10 },
  ],
}

function cameraError(error: unknown) {
  switch ((error as { name?: string } | null)?.name) {
    case 'NotAllowedError': return 'Camera access was blocked. Allow it in your browser settings, then try again.'
    case 'NotFoundError': return 'No camera was found. Connect a camera and try again.'
    case 'NotReadableError':
    case 'AbortError': return 'The camera may be busy. Close other apps using it, then try again.'
    default: return 'The camera could not start. Check your browser settings and try again.'
  }
}

function capturePhoto(video: HTMLVideoElement, effect: Effect) {
  const { videoWidth, videoHeight } = video
  const { clientWidth, clientHeight } = video
  if (!videoWidth || !videoHeight || !clientWidth || !clientHeight) return
  const scale = Math.max(clientWidth / videoWidth, clientHeight / videoHeight)
  const width = clientWidth / scale
  const height = clientHeight / scale
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(width)
  canvas.height = Math.round(height)
  const context = canvas.getContext('2d')
  if (!context) return
  const supportsFilter = Reflect.has(context, 'filter')
  if (supportsFilter) context.filter = effects[effect]
  context.translate(canvas.width, 0)
  context.scale(-1, 1)
  context.drawImage(video, (videoWidth - width) / 2, (videoHeight - height) / 2, width, height, 0, 0, canvas.width, canvas.height)
  if (!supportsFilter && ['Black & White', 'Sepia', 'High Contrast'].includes(effect)) {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < pixels.data.length; i += 4) {
      const [r, g, b] = [pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]]
      const gray = .2126 * r + .7152 * g + .0722 * b
      const contrast = (value: number) => (value - 127.5) * 1.6 + 127.5
      const [red, green, blue] = effect === 'Black & White' ? [gray, gray, gray] : effect === 'Sepia'
        ? [.393 * r + .769 * g + .189 * b, .349 * r + .686 * g + .168 * b, .272 * r + .534 * g + .131 * b]
        : [contrast(r), contrast(g), contrast(b)]
      pixels.data[i] = red
      pixels.data[i + 1] = green
      pixels.data[i + 2] = blue
    }
    context.putImageData(pixels, 0, 0)
  }
  if (!stickers[effect]) return canvas.toDataURL('image/jpeg', .92)
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  if (supportsFilter) context.filter = 'none'
  for (const { icon, x, y, size } of stickers[effect] ?? []) {
    context.font = `${canvas.width * size / 100}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`
    context.fillText(icon, canvas.width * x / 100, canvas.height * y / 100)
  }
  return canvas.toDataURL('image/jpeg', .92)
}

function BoothDialog({ close }: { close: () => void }) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [attempt, retry] = useState(0)
  const [state, setState] = useState<'waiting' | 'ready' | 'error'>('waiting')
  const [error, setError] = useState('')
  const [effect, setEffect] = useState<Effect>('Normal')
  const [photos, setPhotos] = useState<string[]>([])
  const [count, setCount] = useState<number | null>(null)
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => { element?.close() }
  }, [])

  useEffect(() => {
    let active = true
    let stream: MediaStream | undefined
    const preview = video.current
    const ended = () => {
      if (!active) return
      stream?.getTracks().forEach(track => track.stop())
      setError('The camera disconnected. Check your camera and try again.')
      setState('error')
    }

    async function start() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          setError('Camera access is unavailable here. Open the portfolio over HTTPS or localhost in a camera-enabled browser.')
          setState('error')
          return
        }
        const incoming = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
        if (!active || !preview) {
          incoming.getTracks().forEach(track => track.stop())
          return
        }
        stream = incoming
        stream.getVideoTracks().forEach(track => track.addEventListener('ended', ended))
        preview.srcObject = stream
        await preview.play()
        if (active) setState('ready')
      } catch (failure) {
        if (!active) return
        stream?.getTracks().forEach(track => track.stop())
        setError(cameraError(failure))
        setState('error')
      }
    }

    void Promise.resolve().then(() => { if (active) return start() })
    return () => {
      active = false
      stream?.getVideoTracks().forEach(track => track.removeEventListener('ended', ended))
      stream?.getTracks().forEach(track => track.stop())
      if (preview) preview.srcObject = null
    }
  }, [attempt])

  useEffect(() => {
    if (count === null || state !== 'ready') return
    const timer = window.setTimeout(() => {
      if (count > 1) {
        setCount(count - 1)
        return
      }
      try {
        const photo = video.current && capturePhoto(video.current, effect)
        if (!photo) throw new Error('Frame unavailable')
        setPhotos(previous => [...previous, photo])
        setFlash(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
        setError('')
      } catch {
        setError('That photo could not be captured. Try the shutter again.')
      }
      setCount(null)
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [count, effect, state])

  useEffect(() => {
    if (!flash) return
    const timer = window.setTimeout(() => setFlash(false), 150)
    return () => window.clearTimeout(timer)
  }, [flash])

  function reset() {
    setCount(null)
    setFlash(false)
    setPhotos([])
    setEffect('Normal')
    if (state === 'ready') setError('')
  }

  return (
    <dialog ref={dialog} className="booth-dialog" aria-labelledby={id} onCancel={event => { event.preventDefault(); close() }}>
      <div className="booth-layout">
        <header className="booth-toolbar">
          <h2 id={id}>Photo Booth</h2>
          <button type="button" autoFocus onClick={close}>Done</button>
        </header>
        <div className="booth-body">
          <div className="booth-stage">
            <video ref={video} muted playsInline aria-label="Mirrored camera preview" style={{ '--booth-effect': effects[effect] } as CSSProperties} data-ready={state === 'ready'} />
            {state !== 'ready' && <div className="booth-message">
              {state === 'waiting' ? <p role="status">Waiting for your camera… Allow camera access in your browser prompt.</p> : <>
                <p role="alert">{error}</p>
                <button type="button" onClick={() => { setCount(null); setError(''); setState('waiting'); retry(value => value + 1) }}>Try again</button>
              </>}
            </div>}
            {state === 'ready' && stickers[effect] && (
              <div className="booth-stickers" aria-hidden="true">
                {stickers[effect].map(({ icon, x, y, size }) => (
                  <span key={x} style={{ left: `${x}%`, top: `${y}%`, fontSize: `${size}cqw` }}>{icon}</span>
                ))}
              </div>
            )}
            {count !== null && state === 'ready' && <span className="booth-count" role="status">{count}</span>}
            {flash && <span className="booth-flash" aria-hidden="true" />}
          </div>
          {state === 'ready' && error && <p role="status">{error}</p>}
          <div className="booth-controls">
            <label>Effects
              <select value={effect} disabled={count !== null} onChange={event => setEffect(event.target.value as Effect)}>
                {(Object.keys(effects) as Effect[]).map(name => <option key={name}>{name}</option>)}
              </select>
            </label>
            <button className="booth-shutter" type="button" aria-label="Take photo" disabled={state !== 'ready' || count !== null} onClick={() => setCount(3)} />
            <button type="button" onClick={reset}>Reset</button>
          </div>
          {photos.length === 0 ? <p className="booth-empty">Your photos will appear here. Select one to download it.</p> : (
            <ul className="booth-photos" aria-label="Session photos">
              {photos.map((photo, index) => <li key={index}>
                <a href={photo} download={`photo-booth-${index + 1}.jpg`} aria-label={`Download photo ${index + 1}`}><img src={photo} alt="" /></a>
              </li>)}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  )
}

function CameraIcon({ large = false }: { large?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={large ? 'booth-camera-art' : 'booth-camera-mini'}>
      <rect x="4" y="4" width="92" height="92" rx="27" fill={large ? '#d92542' : 'currentColor'} />
      <path d="M5 44Q5 5 33 5H71Q95 5 95 32V45Q50 66 5 44Z" fill={large ? '#ff6581' : 'currentColor'} opacity={large ? '.6' : '0'} />
      <path d="M24 39h10l6-8h20l6 8h10a6 6 0 0 1 6 6v23a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V45a6 6 0 0 1 6-6Z" fill={large ? '#fff0f3' : 'var(--color-surface)'} />
      <circle cx="50" cy="55" r="13" fill={large ? '#721b2d' : 'currentColor'} />
      <circle cx="47" cy="51" r="4" fill="#fff" opacity=".65" />
      <circle cx="72" cy="47" r="2.8" fill={large ? '#d92542' : 'currentColor'} />
    </svg>
  )
}

export function PhotoBooth() {
  const [open, setOpen] = useState(false)
  const tile = useRef<HTMLButtonElement>(null)
  const description = useId()
  return <>
    <button ref={tile} type="button" className="reference-tile photobooth-tile booth-tile" aria-label="Photo Booth" aria-describedby={description} aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <span className="booth-tile-title"><CameraIcon /> Photo Booth</span>
      <CameraIcon large />
      <span className="booth-tile-bottom" aria-hidden="true"><span>↗</span><span>📸 Go on, take a selfie.</span></span>
      <span id={description} className="sr-only">Photos stay in this browser unless you download one.</span>
    </button>
    {open && createPortal(<BoothDialog close={() => {
      setOpen(false)
      requestAnimationFrame(() => tile.current?.focus())
    }} />, tile.current?.closest('.portfolio-desktop') ?? document.body)}
  </>
}
