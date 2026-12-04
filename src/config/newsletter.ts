import { contact } from './homeCards'

export type NewsletterIssue = {
  title: string
  url: string
  date: string
  domain: string
  readingTime: string
  cover?: { src: string; alt: string }
}

type SignupProvider =
  | { name: string; signupUrl: string }
  | { name: string; endpoint: string; requiresConfirmation?: boolean }

export type NewsletterConfig = {
  name: string
  author: string
  portrait: string
  intro: readonly string[]
  cadence?: string
  readers?: string
  price?: string
  history?: string
  archiveUrl?: string
  provider?: SignupProvider
  issues: readonly NewsletterIssue[]
  posts?: readonly { title: string; url: string; description: string }[]
}

export const newsletter: NewsletterConfig = {
  name: 'Newsletter',
  author: contact.name,
  portrait: contact.portrait,
  intro: [
    'Hey, I’m Abhay.',
    'I write about product, business, and what I learn from building things.',
    'Expect notes on customer behaviour, ideas worth testing, and experiments I’m working through.',
  ],
  issues: [],
  posts: [{
    title: 'The seven people you meet on Product LinkedIn',
    url: 'https://www.linkedin.com/posts/abhay-singh-b48317224_productmanagement-productthinking-productdesign-share-7534279059321638912-1x7L/',
    description: 'From biryani teardowns to adding a chatbot to every problem—a lighthearted look at familiar product habits. Which one are you?',
  }],
}
