import type { ReactNode } from 'react'
import { urbanCompany } from '../content/urban-company'
import { klaviyo } from '../content/klaviyo'
import { bigcommerce } from '../content/bigcommerce'
import { delhivery } from '../content/delhivery'
import { featureAdoption } from '../content/feature-adoption'
import { stripeTreasuryAgents } from '../content/stripe-treasury-agents'

export type WritingPost = {
  title: string
  date: string // YYYY-MM-DD
  category: string
  tags?: readonly string[]
  excerpt: string
  readingTime: string
  subtitle?: string
  cover?: { src: string; alt: string; caption?: string; sourceUrl?: string }
} & (
  | { slug: string; body: ReactNode; url?: never }
  | { url: string; slug?: never; body?: never }
)

export type WritingCollection = {
  posts: readonly WritingPost[]
  newsletterUrl?: string
  archiveHighlight?: { quote: string; source: string }
}

export const writing: WritingCollection = { posts: [urbanCompany, klaviyo, bigcommerce, delhivery, featureAdoption, stripeTreasuryAgents] }

export function destination(post: WritingPost) {
  return post.url ?? `/writing/${post.slug}`
}
