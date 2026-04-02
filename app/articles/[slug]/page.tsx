import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getArticleBySlug, getAllSlugs } from '@/lib/mdx'
import GearDecoration from '@/components/effects/GearDecoration'
import SteampunkBorder from '@/components/ui/SteampunkBorder'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug(params.slug)
  if (!article) return {}
  return { title: article.title, description: article.excerpt }
}

export default function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug)
  if (!article) notFound()

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Article header */}
      <header className="relative mb-10">
        <GearDecoration position="top-right" />

        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs font-chinese border px-2 py-0.5 ${
            article.category === '作文'
              ? 'text-vermillion border-vermillion/40'
              : 'text-brass-bright border-brass-bright/40'
          }`}>
            {article.category}
          </span>
          <span className="text-muted text-xs font-gothic">
            {format(new Date(article.date), 'yyyy年MM月dd日', { locale: zhCN })}
          </span>
          <span className="text-muted/50 text-xs font-gothic">{article.readingTime}</span>
        </div>

        <h1 className="font-chinese text-3xl sm:text-4xl text-parchment font-bold leading-tight mb-4">
          {article.title}
        </h1>

        <p className="font-chinese text-muted text-base leading-relaxed mb-6">
          {article.excerpt}
        </p>

        <div className="flex gap-2 flex-wrap mb-6">
          {article.tags.map(tag => (
            <span key={tag} className="text-xs text-muted/60 font-chinese border border-muted/20 px-2 py-0.5">
              #{tag}
            </span>
          ))}
        </div>

        <div className="ink-divider" />
      </header>

      {/* Article content */}
      <SteampunkBorder className="p-6 sm:p-8" hover={false}>
        <article className="prose-ink">
          <MDXRemote source={article.content} />
        </article>
      </SteampunkBorder>

      {/* Back link */}
      <div className="mt-10 text-center">
        <a
          href="/articles"
          className="font-chinese text-sm text-muted hover:text-brass-bright transition-colors tracking-wider"
        >
          ← 返回文章列表
        </a>
      </div>
    </div>
  )
}
