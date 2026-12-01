import { useState } from 'react'

const tracks = [
  { id: '0JOAMHwHFGKbPOwfM26fL7', title: 'Jackpot', art: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02db055ba83d3809eec4c86527' },
  { id: '33KU9huHP1Lv1UWWVkuTYd', title: 'Impostor Syndrome', art: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02f7832bb86831bdec9848acda' },
  { id: '0RsH8g8DxdYZgdGcod5I36', title: 'Bairan', art: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02cdce9a38222807fa703b4396' },
  { id: '4z0d0cyon9MFJAv8se5Giv', title: 'Thaat', art: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0297b0fc06bb0861aef8dc4643' },
  { id: '4VL5XwfATZuAVTW471Wpro', title: 'FUNKED UP - SLOWED', art: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e026e415c25972cc9c91dd1034c' },
]

export function MusicTile() {
  const [selected, setSelected] = useState(tracks[0])
  const [showPlayer, setShowPlayer] = useState(false)

  return (
    <section className="reference-tile music-tile" aria-labelledby="music-title">
      <div className="music-banner">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
          <span><span aria-hidden="true" className="text-[#1ed760]">●</span> Personal playlists</span>
          <a className="hover:underline" href={`https://open.spotify.com/track/${selected.id}`}>Open in Spotify ↗</a>
        </div>
        <div className="music-heading">
          <img src={selected.art} alt="" width="112" height="112" loading="lazy" className="aspect-square w-20 shrink-0 rounded-lg object-cover sm:w-28" />
          <div className="min-w-0 flex-1"><span className="text-xs">Playlist</span><h2 id="music-title">On repeat</h2><p>Abhay Singh · 5 songs</p></div>
          <button type="button" aria-expanded={showPlayer} aria-controls="portfolio-spotify-player" aria-label={showPlayer ? 'Hide Spotify player' : `Show Spotify player for ${selected.title}`} onClick={() => setShowPlayer(!showPlayer)} className="size-11 shrink-0 rounded-full bg-[#1ed760] text-lg text-black hover:bg-[#38e276]">{showPlayer ? '×' : '▶'}</button>
        </div>
      </div>
      <div className="bg-[#121212] px-4 pb-5 pt-2 text-white sm:px-5">
        <div aria-hidden="true" className="flex justify-between border-b border-white/10 px-2 py-2 text-xs text-white/60"><span>Title</span><span>5 songs</span></div>
        <ol className="divide-y divide-line" aria-label="Choose a track">
          {tracks.map((track, index) => (
            <li key={track.id}>
              <button type="button" aria-pressed={track.id === selected.id} onClick={() => { setSelected(track); setShowPlayer(true) }} className="flex min-h-12 w-full items-center gap-3 rounded-control px-2 py-1.5 text-left text-sm hover:bg-white/10 aria-pressed:text-[#1ed760]">
                <span aria-hidden="true" className="w-5 shrink-0 text-center text-white/60">{index + 1}</span>
                <img src={track.art} alt="" width="36" height="36" loading="lazy" className="size-9 shrink-0 rounded object-cover" />
                <span className="font-medium">{track.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <div id="portfolio-spotify-player" hidden={!showPlayer}>
          {showPlayer && <iframe key={selected.id} title={`Spotify player for ${selected.title}`} src={`https://open.spotify.com/embed/track/${selected.id}?theme=0`} className="mt-4 block w-full rounded-panel border-0" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />}
        </div>
      </div>
    </section>
  )
}
