import { useState } from 'react'

export function ArticleShare({ title, path }: { title: string; path: string }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const articleUrl = new URL(window.location.href)
  articleUrl.search = ''
  articleUrl.hash = path
  const link = articleUrl.href
  const intent = new URL('https://x.com/intent/post')
  intent.search = new URLSearchParams({ text: title, url: link }).toString()

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <footer className="writing-share" aria-label="Share this article">
      <h2>Share</h2>
      <div className="writing-share-actions">
        <button type="button" onClick={copyLink}>Copy link</button>
        <a href={intent.href} target="_blank" rel="noopener noreferrer">Post on X <span aria-hidden="true">↗</span></a>
      </div>
      <p role="status">
        {copyStatus === 'copied' && 'Link copied.'}
        {copyStatus === 'failed' && 'Select and copy the article link below.'}
      </p>
      {copyStatus === 'failed' && (
        <input aria-label="Article link" readOnly value={link} onFocus={event => event.currentTarget.select()} />
      )}
    </footer>
  )
}
