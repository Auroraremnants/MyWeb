'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import SteampunkBorder from '@/components/ui/SteampunkBorder'
import type { ArticleMeta } from '@/lib/types'

interface ArticleCardProps {
  article: ArticleMeta
  index?: number
}

const categoryColors: Record<string, string> = {
  '作文': 'text-vermillion border-vermillion/40',
  '学习文章': 'text-brass-bright border-brass-bright/40',
}

export default function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  const categoryStyle = categoryColors[article.category] ?? 'text-muted border-muted/40'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/articles/${article.slug}`}>
        <SteampunkBorder className="p-5 h-full flex flex-col gap-3 cursor-pointer">
          {/* Category + date */}
          <div className="flex items-center justify-between">
            <span className={`text-xs font-chinese border px-2 py-0.5 ${categoryStyle}`}>
              {article.category}
            </span>
            <span className="text-xs text-muted font-gothic">
              {format(new Date(article.date), 'yyyy.MM.dd', { locale: zhCN })}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-chinese text-parchment text-base font-medium leading-snug hover:text-brass-bright transition-colors line-clamp-2">
            {article.title}
          </h3>

          {/* Excerpt */}
          <p className="text-muted text-sm font-chinese leading-relaxed line-clamp-3 flex-1">
            {article.excerpt}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-brass-bright/10">
            <div className="flex gap-1 flex-wrap">
              {article.tags.slice(0, 2).map(tag => (
                <span key={tag} className="text-xs text-muted/60 font-chinese">
                  #{tag}
                </span>
              ))}
            </div>
            <span className="text-xs text-muted/50 font-gothic">{article.readingTime}</span>
          </div>
        </SteampunkBorder>
      </Link>
    </motion.div>
  )
}
