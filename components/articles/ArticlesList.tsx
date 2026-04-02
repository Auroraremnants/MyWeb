'use client'

import { useState } from 'react'
import ArticleCard from '@/components/articles/ArticleCard'
import type { ArticleMeta } from '@/lib/types'

const categories = ['全部', '作文', '学习文章']

export default function ArticlesList({ articles }: { articles: ArticleMeta[] }) {
  const [active, setActive] = useState('全部')

  const filtered = active === '全部' ? articles : articles.filter(a => a.category === active)

  return (
    <>
      {/* Filter */}
      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 text-sm font-chinese tracking-wider border transition-all duration-200 ${
              active === cat
                ? 'border-brass-bright text-brass-bright bg-brass-bright/10'
                : 'border-brass-bright/20 text-muted hover:border-brass-bright/50 hover:text-parchment'
            }`}
          >
            {cat}
            <span className="ml-1.5 text-xs opacity-60">
              {cat === '全部' ? articles.length : articles.filter(a => a.category === cat).length}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="text-center text-muted font-chinese py-20">暂无文章</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>
      )}
    </>
  )
}
