import { projects } from '../pages/PortfolioSections'

type Resource = { title: string; description: string; url: string; pinned?: boolean }
export type CollectionIcon = 'notion' | 'github' | 'reading' | 'podcasts' | 'design' | 'books'
type Collection = { name: string; icon: CollectionIcon; resources: Resource[]; profile?: string }

const githubProfile = 'https://github.com/Singh5320'
const projectDescriptions: Record<string, string> = {
  'doc.check': 'AI-powered claim verification.',
  'geo-action-engine': 'Improving product visibility in AI-generated answers.',
  'Skincare.product.case.study': 'Skincare product strategy and consumer research.',
  'vera-bot': 'Conversational AI and merchant engagement.',
  'nugget.zomato.casestudy': 'From an internal support tool to an enterprise AI platform.',
}

export const internetCollections: readonly Collection[] = [
  {
    name: 'Notion',
    icon: 'notion',
    resources: [
      { title: "Steve Jobs — An Email to Himself", description: "A reminder of humility and gratitude.", url: "https://putsomethingback.stevejobsarchive.com/", pinned: true },
      { title: "Make Something Wonderful", description: "Steve Jobs in his own words.", url: "https://book.stevejobsarchive.com/" },
      { title: "Y Combinator Startup Library", description: "Building companies from zero.", url: "https://www.ycombinator.com/library" },
      { title: "Mental Models Library", description: "Better thinking and decision-making.", url: "https://fs.blog/mental-models/" },
      { title: "Shape Up — Basecamp", description: "A different approach to building products.", url: "https://basecamp.com/shapeup" },
    ],
  },
  {
    name: 'GitHub',
    icon: 'github',
    profile: githubProfile,
    resources: projects.map(({ name, repository, description }) => ({
      title: name,
      description: projectDescriptions[repository] ?? description,
      url: `${githubProfile}/${repository}`,
    })),
  },
  {
    name: 'Reading',
    icon: 'reading',
    resources: [
      { title: "Paul Graham Essays", description: "Startups, ambition and independent thinking.", url: "https://paulgraham.com/articles.html" },
      { title: "Lenny’s Newsletter", description: "Product management, growth and building companies.", url: "https://www.lennysnewsletter.com/" },
      { title: "Stratechery", description: "Technology, economics and business strategy.", url: "https://stratechery.com/" },
      { title: "The Generalist", description: "Companies and ideas shaping the future.", url: "https://www.generalist.com/" },
      { title: "Farnam Street", description: "Mental models and better decision-making.", url: "https://fs.blog/" },
    ],
  },
  {
    name: 'Podcasts',
    icon: 'podcasts',
    resources: [
      { title: "Acquired", description: "The stories behind extraordinary companies.", url: "https://www.acquired.fm/" },
      { title: "Founders", description: "Lessons from exceptional entrepreneurs.", url: "https://www.founderspodcast.com/" },
      { title: "Lenny’s Podcast", description: "Conversations with product and growth practitioners.", url: "https://www.lennyspodcast.com/" },
      { title: "Dwarkesh Podcast", description: "Artificial intelligence, science and the future.", url: "https://www.dwarkesh.com/" },
      { title: "The Knowledge Project", description: "Psychology, judgment and decision-making.", url: "https://fs.blog/knowledge-project-podcast/" },
    ],
  },
  {
    name: 'Design',
    icon: 'design',
    resources: [
      { title: "Sam Dickie", description: "Personal website and interface inspiration.", url: "https://www.samdickie.me/" },
      { title: "Lando Norris", description: "Immersive digital storytelling.", url: "https://landonorris.com/" },
      { title: "Oryzo", description: "Experimental and interactive digital experiences.", url: "https://oryzo.ai/" },
      { title: "Mobbin", description: "Real-world product design patterns.", url: "https://mobbin.com/" },
      { title: "Awwwards", description: "Digital design and creative development.", url: "https://www.awwwards.com/" },
    ],
  },
  {
    name: 'Books',
    icon: 'books',
    resources: [
      { title: "Steve Jobs", description: "Walter Isaacson", url: "https://www.simonandschuster.com/books/Steve-Jobs/Walter-Isaacson/9781982176860" },
      { title: "Zero to One", description: "Peter Thiel with Blake Masters", url: "https://www.penguinrandomhouse.com/books/234730/zero-to-one-by-peter-thiel-with-blake-masters/" },
      { title: "The Psychology of Money", description: "Morgan Housel", url: "https://www.panmacmillan.com/authors/morgan-housel/the-psychology-of-money/9780857197689" },
      { title: "Thinking, Fast and Slow", description: "Daniel Kahneman", url: "https://www.penguinrandomhouse.com/books/89308/thinking-fast-and-slow-by-daniel-kahneman/" },
      { title: "The Almanack of Naval Ravikant", description: "Eric Jorgenson", url: "https://www.navalmanack.com/" },
    ],
  },
]
