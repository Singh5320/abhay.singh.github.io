import { useEffect, useRef, useState } from 'react'
import portrait from '../../assets/abhay-portrait.png'
import lightMap from '../../assets/westminster-light.svg'
import darkMap from '../../assets/westminster-dark.svg'
import routeData from '../../assets/westminster-route.json'

type Waypoint = { x: number; y: number; street: string }
type LocationConfig = {
  name: string
  avatar: string
  area: string
  maps: { light: string; dark: string; aspect: number }
  route: readonly Waypoint[]
  lapMs: number
}

const westminster: LocationConfig = {
  name: 'Abhay Singh',
  avatar: portrait,
  area: 'Westminster, London',
  maps: { light: lightMap, dark: darkMap, aspect: routeData.width / routeData.height },
  route: routeData.points.map(([x, y], index) => ({
    x: x / routeData.width,
    y: y / routeData.height,
    street: routeData.streets[index],
  })),
  lapMs: 45000,
}

export function LocationTile({ config = westminster }: { config?: LocationConfig }) {
  const card = useRef<HTMLElement>(null)
  const marker = useRef<HTMLDivElement>(null)
  const [street, setStreet] = useState(config.route[0]?.street ?? config.area)

  useEffect(() => {
    const element = card.current
    const pin = marker.current
    if (!element || !pin || config.route.length < 2) return

    const { route, maps, lapMs } = config
    const points = [...route, route[0]]
    const lengths = [0]
    for (let i = 1; i < points.length; i++) {
      const dx = (points[i].x - points[i - 1].x) * maps.aspect
      const dy = points[i].y - points[i - 1].y
      lengths.push(lengths[i - 1] + Math.hypot(dx, dy))
    }
    const total = lengths.at(-1) ?? 0
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    let progress = 0.12
    let frame = 0
    let previousTime: number | undefined
    let visible = typeof IntersectionObserver === 'undefined'
    let lastStreet = ''

    function draw() {
      if (!element || !pin) return
      const distance = progress * total
      const segment = Math.max(0, lengths.findIndex(length => length > distance) - 1)
      const start = points[segment]
      const end = points[segment + 1]
      const fraction = (distance - lengths[segment]) / (lengths[segment + 1] - lengths[segment] || 1)
      const height = Math.max(element.clientHeight, element.clientWidth / maps.aspect)
      const width = height * maps.aspect
      const x = (start.x + (end.x - start.x) * fraction) * width + (element.clientWidth - width) / 2
      const y = (start.y + (end.y - start.y) * fraction) * height + (element.clientHeight - height) / 2
      pin.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (lastStreet !== end.street) {
        lastStreet = end.street
        setStreet(lastStreet)
      }
    }

    function tick(time: number) {
      if (previousTime !== undefined) progress = (progress + (time - previousTime) / lapMs) % 1
      previousTime = time
      draw()
      frame = requestAnimationFrame(tick)
    }

    function syncMotion() {
      cancelAnimationFrame(frame)
      previousTime = undefined
      const running = visible && !document.hidden && !reduced?.matches
      if (element) element.dataset.walking = String(running)
      if (running) frame = requestAnimationFrame(tick)
    }

    draw()
    const intersection = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncMotion()
    })
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(draw)
    intersection?.observe(element)
    resize?.observe(element)
    window.addEventListener('resize', draw)
    reduced?.addEventListener('change', syncMotion)
    document.addEventListener('visibilitychange', syncMotion)
    syncMotion()
    return () => {
      cancelAnimationFrame(frame)
      intersection?.disconnect()
      resize?.disconnect()
      window.removeEventListener('resize', draw)
      reduced?.removeEventListener('change', syncMotion)
      document.removeEventListener('visibilitychange', syncMotion)
    }
  }, [config])

  return (
    <section ref={card} className="reference-tile find-my-tile" aria-label={`Simulated walk in ${config.area}`}>
      <img className="find-my-map find-my-map-dark" src={config.maps.dark} alt="" loading="lazy" />
      <img className="find-my-map find-my-map-light" src={config.maps.light} alt="" loading="lazy" />
      <div ref={marker} className="find-my-marker" aria-hidden="true" hidden={config.route.length < 2}>
        <span className="find-my-halo" /><span className="find-my-dot" />
        <span className="find-my-pin"><img src={config.avatar} alt="" /></span>
      </div>
      <div className="find-my-identity"><img src={config.avatar} alt="" /><div><strong>{config.name}</strong><span>{street}</span><span className="sr-only">Simulated walk</span></div></div>
      <div className="find-my-controls" aria-hidden="true"><span className="find-my-compass">N</span><span className="find-my-zoom"><span>+</span><span>−</span></span></div>
      <a className="find-my-attribution" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
    </section>
  )
}
