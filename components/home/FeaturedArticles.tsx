import Link from 'next/link'
import { getFeaturedArticles } from '@/lib/mdx'
import ArticleCard from '@/components/articles/ArticleCard'
import GearDecoration from '@/components/effects/GearDecoration'

export default function FeaturedArticles() {
  const articles = getFeaturedArticles()

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-brass-bright/30" />
        <h2 className="font-chinese text-brass-bright text-lg tracking-widest whitespace-nowrap">
          精选文章
        </h2>
        <GearDecoration position="inline" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-brass-bright/30" />
      </div>

      {articles.length === 0 ? (
        <p className="text-center text-muted font-chinese py-12">暂无精选文章</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>
      )}

      <div className="text-center mt-10">
        <Link
          href="/articles"
          className="font-chinese text-sm text-muted hover:text-brass-bright transition-colors tracking-wider"
        >
          查看全部文章 →
        </Link>
      </div>
    </section>
  )
}
