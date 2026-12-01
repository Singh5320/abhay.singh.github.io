import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'

function readingPick(id: string, title: string, author: string, topic: string, isbn: string, summary: string) {
  return { id, title, author, topic, summary, cover: `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`, source: `https://openlibrary.org/isbn/${isbn}` }
}

const books = [
  { id: 'beyond-good-and-evil', title: 'Beyond Good and Evil', author: 'Friedrich Nietzsche', topic: 'Philosophy', cover: 'https://images.penguinrandomhouse.com/cover/9780140449235', source: 'https://www.penguinrandomhouse.com/books/288761/beyond-good-and-evil-by-friedrich-nietzsche/9780140449235/', summary: 'Nietzsche questions inherited ideas about morality and truth, and examines the assumptions behind philosophical judgments.' },
  { id: 'seo', title: 'Product-Led SEO', author: 'Eli Schwartz', topic: 'Product & startups', cover: 'https://covers.openlibrary.org/b/isbn/9781544519562-L.jpg?default=false', source: 'https://www.elischwartz.co/book', summary: 'A framework for building organic search growth around what users need from a product.' },
  { id: 'market', title: 'The Man Who Solved the Market', author: 'Gregory Zuckerman', topic: 'Money & investing', cover: 'https://images.penguinrandomhouse.com/cover/9780735217980', source: 'https://www.penguinrandomhouse.com/books/557104/the-man-who-solved-the-market-by-gregory-zuckerman/', summary: 'The story of Jim Simons and the team that built Renaissance Technologies’ quantitative trading operation.' },
  { id: 'infinity', title: 'The Infinity Machine', author: 'Sebastian Mallaby', topic: 'Business stories', cover: 'https://images.penguinrandomhouse.com/cover/9780593831847', source: 'https://www.penguinrandomhouse.com/books/752231/the-infinity-machine-by-sebastian-mallaby/', summary: 'A biography of Demis Hassabis that follows the founding of DeepMind and its pursuit of more capable AI.' },
  readingPick("inspired", "Inspired", "Marty Cagan", "Product & startups", "9781119387503", "How empowered product teams discover and build technology products customers value."),
  readingPick("discovery", "Continuous Discovery Habits", "Teresa Torres", "Product & startups", "9781736633304", "Build a regular habit of customer interviews, opportunity mapping, and assumption testing."),
  readingPick("mom-test", "The Mom Test", "Rob Fitzpatrick", "Product & startups", "9781492180746", "Ask about real behavior to get more useful customer feedback and fewer polite compliments."),
  readingPick("rumelt", "Good Strategy Bad Strategy", "Richard Rumelt", "Strategy", "9780307886231", "Diagnose the central challenge, choose a guiding policy, and coordinate actions around it."),
  readingPick("playing", "Playing to Win", "A. G. Lafley and Roger L. Martin", "Strategy", "9781422187395", "Turn strategy into a set of connected choices about where to play and how to win."),
  readingPick("crossing", "Crossing the Chasm", "Geoffrey A. Moore", "Strategy", "9780062292988", "A go-to-market guide to moving a technology product from early adopters to mainstream buyers."),
  readingPick("meditations", "Meditations", "Marcus Aurelius", "Philosophy", "9780812968255", "Private reflections on judgment, duty, and how to respond to what lies outside your control."),
  readingPick("republic", "The Republic", "Plato", "Philosophy", "9780140455113", "A dialogue about justice, education, and the relationship between individual character and political life."),
  readingPick("meaning", "Man’s Search for Meaning", "Viktor E. Frankl", "Philosophy", "9780807014295", "Frankl reflects on meaning and responsibility through his experiences and work as a psychiatrist."),
  readingPick("systems", "Thinking in Systems", "Donella H. Meadows", "Critical thinking", "9781603580557", "Use feedback loops, delays, and leverage points to understand why complex systems behave as they do."),
  readingPick("forecasting", "Superforecasting", "Philip E. Tetlock and Dan Gardner", "Critical thinking", "9780804136716", "Break uncertain questions into parts, estimate probabilities, and revise them as evidence changes."),
  readingPick("bets", "Thinking in Bets", "Annie Duke", "Critical thinking", "9780735216358", "Separate decision quality from outcomes and reason more clearly when information is incomplete."),
]

function BookCover({ book }: { book: typeof books[number] }) {
  const [failed, setFailed] = useState(false)
  return <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-soft shadow-lg">
    {failed ? <span className="absolute inset-0 flex items-center justify-center p-3 text-center text-sm font-semibold">{book.title}</span> : <img src={book.cover} alt="" loading="lazy" onError={() => setFailed(true)} className="size-full object-cover" />}
  </div>
}

function BooksLabel() {
  return <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted"><span aria-hidden="true" className="rounded-lg bg-orange-500 p-1.5">📖</span> Books</span>
}

export function BooksTile() {
  return <Link to="/books" className="reference-tile col-span-2 block hover:ring-1 hover:ring-muted">
    <BooksLabel />
    <div className="mt-8 grid items-end gap-6 sm:grid-cols-2">
      <div><h2 className="text-2xl font-semibold tracking-tight">On my shelf</h2><p className="mt-2 text-sm text-muted">{books.length} books to explore.</p><span aria-hidden="true" className="mt-4 inline-flex size-10 items-center justify-center rounded-full bg-ink text-xl text-canvas">→</span></div>
      <div aria-hidden="true" className="grid grid-cols-3 gap-2 border-b-4 border-line pb-2">
        {books.filter(book => ['beyond-good-and-evil', 'inspired', 'discovery'].includes(book.id)).map(book => <BookCover key={book.id} book={book} />)}
      </div>
    </div>
  </Link>
}

export function BooksPage() {
  const [params, setParams] = useSearchParams()
  const topics = [...new Set(books.map(book => book.topic))]
  const topic = params.get('topic')
  const book = books.find(item => item.id === params.get('book'))
  const visible = books.filter(item => !topics.includes(topic ?? '') || item.topic === topic)

  if (book) return <article className="mx-auto max-w-3xl py-8">
    <Link to={topic ? `/books?${new URLSearchParams({ topic })}` : '/books'} className="text-link">All books</Link>
    <div className="mt-6 grid gap-6 sm:grid-cols-[10rem_1fr]">
      <div className="w-32 sm:w-full"><BookCover key={book.id} book={book} /></div>
      <div><p className="text-sm text-muted">{book.topic}</p><h1 className="mt-2 text-4xl font-semibold">{book.title}</h1><p className="mt-2 text-muted">{book.author}</p><p className="mt-5 leading-relaxed">{book.summary}</p><a className="text-link mt-4" href={book.source}>Book details and purchase options</a></div>
    </div>
  </article>

  return <section className="mx-auto max-w-5xl py-8">
    <BooksLabel />
    <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">On my shelf</h1>
    <p className="mt-3 text-lg text-muted">Pick a book for a quick summary and where to find it.</p>
    <p className="mt-4 text-sm text-muted">{books.length} books · {topics.length} topics</p>
    <div className="my-7 flex flex-wrap gap-2" role="group" aria-label="Filter books by topic">
      {[null, ...topics].map(item => {
        const active = item === topic || (item === null && !topics.includes(topic ?? ''))
        return <button key={item ?? 'all'} type="button" aria-pressed={active} onClick={() => setParams(item ? { topic: item } : {})} className={`min-h-11 rounded-full border border-line px-4 text-sm font-medium ${active ? 'bg-ink text-canvas' : 'bg-surface hover:bg-soft'}`}>
          {item ?? 'All'} <span className="ml-1 opacity-75">{item ? books.filter(entry => entry.topic === item).length : books.length}</span>
        </button>
      })}
    </div>
    <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-8">
      {visible.map(item => <li key={item.id}><Link className="group block rounded-lg" to={`/books?${new URLSearchParams({ ...(topic ? { topic } : {}), book: item.id })}`}>
        <BookCover book={item} /><h2 className="mt-3 font-semibold group-hover:underline">{item.title}</h2><p className="mt-1 text-sm text-muted">{item.author}</p>
      </Link></li>)}
    </ul>
  </section>
}
