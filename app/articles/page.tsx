import type { Metadata } from 'next'
import { getAllArticles } from '@/lib/mdx'
import ArticlesList from '@/components/articles/ArticlesList'
import GearDecoration from '@/components/effects/GearDecoration'

export const metadata: Metadata = { title: '文章' }

export default function ArticlesPage() {
  const articles = getAllArticles()

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Page header */}
      <div className="relative mb-12">
        <GearDecoration position="top-right" />
        <p className="font-gothic text-brass-bright/50 text-xs tracking-[0.3em] mb-2">WRITINGS</p>
        <h1 className="font-chinese text-4xl text-parchment font-bold mb-3">文章</h1>
        <p className="font-chinese text-muted">作文与学习笔记，记录思考的痕迹。</p>
        <div className="ink-divider mt-6" />
      </div>

      <ArticlesList articles={articles} />
    </div>
  )
}
