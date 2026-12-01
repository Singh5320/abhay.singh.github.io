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
  issueDescription: string
  cadence?: string
  readers?: string
  price?: string
  history?: string
  archiveUrl?: string
  provider?: SignupProvider
  issues: readonly NewsletterIssue[]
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
  issueDescription: 'Expect notes on customer behaviour, ideas worth testing, and experiments I’m working through.',
  issues: [],
}
