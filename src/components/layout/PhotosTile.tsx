import { useEffect, useId, useRef, useState } from 'react'
import { galleryPhotos } from '../../config/homeCards'

const motionQuery = '(prefers-reduced-motion: reduce)'

export function PhotosTile({ photos = galleryPhotos }: { photos?: typeof galleryPhotos }) {
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [paused, setPaused] = useState(false)
  const [details, setDetails] = useState(false)
  const [reduce, setReduce] = useState(() => window.matchMedia?.(motionQuery)?.matches ?? false)
  const info = useRef<HTMLButtonElement>(null)
  const detailsId = useId()
  const photo = photos[index]
  const multiple = photos.length > 1

  useEffect(() => {
    const query = window.matchMedia?.(motionQuery)
    const change = () => setReduce(query?.matches ?? false)
    query?.addEventListener?.('change', change)
    return () => query?.removeEventListener?.('change', change)
  }, [])

  useEffect(() => {
    if (!multiple || hover || focus || paused || details || reduce) return
    const timer = window.setTimeout(() => {
      setPrevious(index)
      setIndex((index + 1) % photos.length)
    }, 6500)
    return () => window.clearTimeout(timer)
  }, [multiple, hover, focus, paused, details, reduce, index, photos.length])

  if (!photo) return null

  return (
    <section className="reference-tile home-photos" aria-label="Photos"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false) }}
      onKeyDown={event => {
        if (event.key === 'Escape' && details) {
          event.stopPropagation()
          setDetails(false)
          info.current?.focus()
        }
      }}>
      <button type="button" className="home-photo-next" aria-label="Show next photo"
        aria-describedby={`${detailsId}-location`} aria-disabled={!multiple} onClick={() => {
          if (!multiple) return
          setPrevious(index)
          setIndex((index + 1) % photos.length)
        }}>
        {!reduce && previous !== null && (
          <img className="home-photo-previous" src={photos[previous].src} alt="" aria-hidden="true" style={{ objectPosition: photos[previous].focalPoint }} />
        )}
        <img key={photo.src} className={!reduce && previous !== null ? 'home-photo-arriving' : undefined}
          src={photo.src} alt={photo.alt} style={{ objectPosition: photo.focalPoint }}
          fetchPriority={index === 0 && previous === null ? 'high' : 'auto'} decoding="async" onLoad={event => event.currentTarget.classList.add('home-photo-loaded')} />
      </button>
      <div className="home-photo-dots home-photo-glass" role="img" aria-label={`Photo ${index + 1} of ${photos.length}`}>
        {photos.map((entry, position) => <span key={entry.src} data-current={index === position} />)}
      </div>
      <span className="home-photo-mark" aria-hidden="true">
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="15" rx="4" fill="#8362ea" />
          <circle cx="15.5" cy="9.5" r="2" fill="#ffd36c" />
          <path d="m5 17 4-5 3 3 2-2 5 4v1H5z" fill="#65e5ca" />
          <path d="M8 3h9" stroke="#fb78a5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      {multiple && !reduce && (
        <button type="button" className="home-photo-pause home-photo-glass" onClick={() => setPaused(value => !value)}
          aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}>
          <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
        </button>
      )}
      <div className="home-photo-footer">
        <span id={`${detailsId}-location`} className="home-photo-location home-photo-glass" title={photo.location}>
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
          <span>{photo.location}</span>
        </span>
        <button ref={info} type="button" className="home-photo-info home-photo-glass"
          aria-label={details ? 'Hide photo details' : 'Show photo details'} aria-expanded={details}
          aria-controls={detailsId} onClick={() => setDetails(value => !value)}>ⓘ</button>
      </div>
      <div className="home-photo-details home-photo-glass" id={detailsId} hidden={!details}>
        <strong>{photo.location}</strong>
        {photo.caption && <p>{photo.caption}</p>}
        {photo.date && <time dateTime={photo.date}>{photo.date}</time>}
        {photo.credit && (
          <p>{photo.credit.adjacent && <>© <a className="underline" href="https://gileslaurent.com">gileslaurent.com</a> · </>}<a className="underline" href={photo.credit.source}>{photo.credit.author}</a> · <a className="underline" href={photo.credit.licenseUrl}>{photo.credit.license}</a> · Resized for web.</p>
        )}
      </div>
    </section>
  )
}
