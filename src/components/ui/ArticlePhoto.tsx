type ArticlePhotoProps = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  source: string
}

export function ArticlePhoto({ src, width, height, alt, caption, source }: ArticlePhotoProps) {
  return (
    <figure className="article-photo" data-portrait={height > width}>
      <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
      <figcaption>{caption} <a href={source}>Photo via Pexels</a></figcaption>
    </figure>
  )
}
