export type PostLocale = 'KO' | 'EN'

export type PostCategory = 'COMPANY' | 'SAFERS' | 'NOTICE'

export type PostStatus = 'DRAFT' | 'PUBLISHED'

export type Post = {
  id: number
  locale: PostLocale
  category: PostCategory
  title: string
  summary: string
  body_html: string
  thumbnail_path: string | null
  source_url: string | null
  status: PostStatus
  published_at: string | null
  created_at: string
  updated_at: string
}

export type PostInput = {
  locale: PostLocale
  category: PostCategory
  title: string
  summary: string
  body_html: string
  thumbnail_path?: string | null
  source_url?: string | null
  status: PostStatus
  published_at?: string | null
}
