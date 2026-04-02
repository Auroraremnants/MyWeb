import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { Article, ArticleMeta } from './types'

const articlesDir = path.join(process.cwd(), 'content/articles')

function parseMeta(slug: string, data: Record<string, unknown>, content: string): ArticleMeta {
  return {
    slug,
    title: String(data.title ?? ''),
    date: String(data.date ?? ''),
    category: String(data.category ?? ''),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    excerpt: String(data.excerpt ?? ''),
    featured: Boolean(data.featured),
    readingTime: readingTime(content).text,
  }
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(articlesDir)) return []
  const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md') || f.endsWith('.mdx'))
  return files
    .map(file => {
      const slug = file.replace(/\.mdx?$/, '')
      const raw = fs.readFileSync(path.join(articlesDir, file), 'utf-8')
      const { data, content } = matter(raw)
      return parseMeta(slug, data, content)
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getArticleBySlug(slug: string): Article | null {
  const extensions = ['.md', '.mdx']
  for (const ext of extensions) {
    const filePath = path.join(articlesDir, slug + ext)
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8')
      const { data, content } = matter(raw)
      return { ...parseMeta(slug, data, content), content }
    }
  }
  return null
}

export function getFeaturedArticles(): ArticleMeta[] {
  return getAllArticles().filter(a => a.featured).slice(0, 3)
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(articlesDir)) return []
  return fs
    .readdirSync(articlesDir)
    .filter(f => f.endsWith('.md') || f.endsWith('.mdx'))
    .map(f => f.replace(/\.mdx?$/, ''))
}
