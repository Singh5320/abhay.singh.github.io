import artwork from '../../assets/steve-jobs-scanline.svg'

export function SteveJobsScanline({ showSource = true }: { showSource?: boolean }) {
  return (
    <figure>
      <img
        className="block aspect-[4/3] h-auto w-full rounded-xl object-contain"
        src={artwork}
        width={1680}
        height={1260}
        loading="lazy"
        decoding="async"
        alt="Steve Jobs rendered as warm monochrome scanlines"
      />
      {showSource && <figcaption className="mt-2 text-xs text-muted">
        <a className="underline" href="https://github.com/Singh5320/steve-jobs-">View scanline source on GitHub</a>
      </figcaption>}
    </figure>
  )
}
