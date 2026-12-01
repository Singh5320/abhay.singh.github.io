import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router'

import docCheckCover from '../assets/project-doc-check.jpg'
import geoCover from '../assets/project-geo-action-engine.jpg'
import skinwiseCover from '../assets/project-skinwise.jpg'
import veraCover from '../assets/project-vera-bot.jpg'
import nuggetCover from '../assets/project-nugget.jpg'

export const projects = [
  { name: 'Doc Check', repository: 'doc.check', cover: docCheckCover, coverAlt: 'Document checklist with verification marks', description: 'Doc Check is a PDF fact-checking app that extracts factual claims, checks them against live web sources, and provides verdicts, corrections, and evidence links. Built with Python, Streamlit, Gemini, and Tavily.',
    brief: {
      status: "Working app",
      what: "I built a PDF fact-checker that lets readers verify individual claims and trace them back to the document.",
      how: "I used Python and Streamlit to extract text and suggest claims with page numbers. Users choose what to check, Tavily retrieves web evidence, and Gemini produces a verdict with an explanation, source links, and a correction where supported.",
      result: "All five claims in the live sample evaluation returned a result, including an insufficient-evidence verdict for an invented company. The evaluation identified inconsistent verdict labels for wrong dates and quantities and a need for stronger primary-source selection.",
    },
  },
  { name: 'GEO Action Engine', repository: 'geo-action-engine', cover: geoCover, coverAlt: 'Search results with visibility and analytics icons', description: 'A product proposal for identifying gaps in AI answers and checking updates to product pages.',
    brief: {
      status: "Product proposal",
      what: "I designed a workflow for brands to identify gaps in how AI tools describe their products and decide which product pages to update.",
      how: "I compared competitor features and pricing, reviewed product-page evidence from Comet and Gully Labs, and designed wireframes for finding a gap, verifying a page edit, and rechecking the AI answer.",
      result: "I delivered an 11-slide strategy deck with wireframes, a pilot roadmap, pricing hypotheses, and success metrics. Pilot targets are illustrative. The proposal has yet to be tested with live rankings or brand edits.",
    },
  },
  { name: 'Skinwise', repository: 'Skincare.product.case.study', cover: skinwiseCover, coverAlt: 'Skincare bottle beside review cards and a chart', description: 'A skincare strategy case study with review analysis, a prototype, and a proposed freemium roadmap.',
    brief: {
      status: "Research & prototype",
      what: "I explored how a skincare companion could help beginners choose products, build manageable routines, and track their experience.",
      how: "I analysed 1,093,895 Sephora reviews in Python after removing duplicates. I used recurring themes such as hydration, routines, and irritation to develop product hypotheses and sequence a roadmap for activation, retention, and monetisation.",
      result: "I built a browser prototype with product discovery, saved routines, check-ins, and a review dashboard, and proposed a freemium model. User validation and commercial outcomes remain unmeasured.",
    },
  },
  { name: 'Vera Bot', repository: 'vera-bot', cover: veraCover, coverAlt: 'Conversational assistant with chat bubbles', description: 'A conversational assistant project with source code and setup documentation.',
    brief: {
      status: "Challenge submission",
      what: "I built a messaging assistant that helps merchants act on timely signals and skips outreach when there is too little evidence to write a useful message.",
      how: "I used Python rules to compose messages from supplied merchant and customer context. Validation checks offers and limits each message to one call to action. An optional AI pass polishes the wording, with a rules-based fallback.",
      result: "The submission generated grounded messages for 25 of 30 challenge test cases and suppressed five that lacked usable context. Production engagement and conversion were outside the evaluation.",
    },
  },
  { name: 'Nugget by Zomato', repository: 'nugget.zomato.casestudy', cover: nuggetCover, coverAlt: 'Support dashboard with a magnifying glass and analytics charts', description: 'A product teardown of how Zomato’s internal support tool became an enterprise AI platform.',
    brief: {
      status: "Independent teardown",
      what: "I analysed how Zomato turned an internal customer support tool into an enterprise AI platform and examined what would make it viable for external buyers.",
      how: "I mapped the needs of customers, agents, support leaders, and enterprise buyers. I reviewed company-reported metrics, assessed go-to-market trade-offs, and designed a pilot that tracks verified resolutions, support costs, and customer experience.",
      result: "I delivered a strategy deck and experiment plan for a focused commerce pilot. The analysis documents company-reported internal improvements. The impact of the proposed pilot and external product-market fit remain open questions.",
    },
  },
]

export function ProjectsPage() {
  const [searchParams] = useSearchParams()
  const selected = projects.find(project => project.repository === searchParams.get('project'))

  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (selected) title.current?.focus()
  }, [selected])

  if (selected) {
    return (
      <article className="mx-auto max-w-5xl rounded-shell border border-line bg-surface">
        <div className="border-b border-line px-5 py-3 sm:px-8">
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
            <span aria-hidden="true">‹</span> All projects
          </Link>
        </div>
        <div className="p-5 sm:p-8">
          <header className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 sm:gap-6">
            <img src={selected.cover} alt="" className="size-16 rounded-2xl border border-line object-cover shadow-sm sm:size-24" />
            <div>
              <p className="text-sm font-medium text-muted">{selected.brief.status}</p>
              <h1 ref={title} tabIndex={-1} className="mt-1 text-3xl font-bold leading-tight tracking-tight focus:outline-none sm:text-5xl">{selected.name}</h1>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{selected.description}</p>
              <a href={`https://github.com/Singh5320/${selected.repository}`} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-semibold text-canvas hover:opacity-85">
                View on GitHub <span className="ml-2" aria-hidden="true">↗</span>
              </a>
            </div>
          </header>

          <section className="mt-8 border-t border-line pt-6" aria-labelledby="project-preview">
            <h2 id="project-preview" className="mb-3 text-xl font-semibold tracking-tight">Preview</h2>
            <img src={selected.cover} alt={selected.coverAlt} width={1672} height={941} className="w-full rounded-shell border border-line" />
          </section>

          <section className="mt-8 border-t border-line pt-6" aria-labelledby="project-brief">
            <h2 id="project-brief" className="mb-4 text-xl font-semibold tracking-tight">Project brief</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { heading: 'What I did', text: selected.brief.what },
                { heading: 'How I did it', text: selected.brief.how },
                { heading: 'Result', text: selected.brief.result },
              ].map(({ heading, text }) => (
                <section key={heading} className="rounded-panel border border-line bg-conversation p-4">
                  <h3 className="font-semibold">{heading}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text}</p>
                </section>
              ))}
            </div>
          </section>
        </div>
      </article>
    )
  }

  return <section className="mx-auto max-w-6xl pb-8">
    <header className="py-8 text-center sm:py-12">
      <p className="text-sm text-muted">Tools, prototypes, and product case studies</p>
      <h1 className="mt-2 text-5xl font-semibold tracking-tight">Projects</h1>
    </header>
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map(({ name, repository, description, cover }) => (
        <li key={repository}>
          <Link to={`/projects?project=${encodeURIComponent(repository)}`} className="group flex h-full flex-col rounded-shell border border-line bg-surface transition-colors hover:border-muted">
            <img src={cover} alt="" width={1672} height={941} className="w-full rounded-t-shell object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-lg font-semibold">{name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </div>
            <span className="project-glass-action">View Project</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
}
