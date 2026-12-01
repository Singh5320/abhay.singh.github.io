import { useEffect, useId, useRef, useState } from 'react'
import { galleryPhotos } from '../../config/homeCards'

const motionQuery = '(prefers-reduced-motion: reduce)'

export function PhotosTile({ photos = galleryPhotos }: { photos?: typeof galleryPhotos }) {
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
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
    if (!multiple || hover || focus || details || reduce) return
    const timer = window.setTimeout(() => {
      setPrevious(index)
      setIndex((index + 1) % photos.length)
    }, 6500)
    return () => window.clearTimeout(timer)
  }, [multiple, hover, focus, details, reduce, index, photos.length])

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
      <div className="home-photo-footer">
        <button ref={info} id={`${detailsId}-location`} type="button" className="home-photo-location home-photo-glass"
          aria-expanded={details} aria-controls={detailsId} onClick={() => setDetails(value => !value)}>
          <span aria-hidden="true">&#128205;</span><span>{photo.location}</span>
        </button>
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
