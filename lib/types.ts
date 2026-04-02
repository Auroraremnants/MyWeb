export interface ArticleMeta {
  slug: string
  title: string
  date: string
  category: '作文' | '学习文章' | string
  tags: string[]
  excerpt: string
  featured?: boolean
  readingTime: string
}

export interface Article extends ArticleMeta {
  content: string
}
