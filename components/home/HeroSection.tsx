'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import GearDecoration from '@/components/effects/GearDecoration'

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6">
      <GearDecoration position="top-right" />
      <GearDecoration position="bottom-left" />

      {/* Ink wash circle backdrop */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(44,43,78,0.8) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-3xl">
        {/* Decorative top line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex items-center gap-4 mb-8 justify-center"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-brass-bright/60" />
          <span className="font-gothic text-brass-bright/60 text-xs tracking-[0.3em] uppercase">
            Ink & Steam Chronicles
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-brass-bright/60" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-chinese text-5xl sm:text-7xl font-bold mb-4 leading-tight"
          style={{ color: '#e8e0d0', textShadow: '0 0 40px rgba(201,168,76,0.2)' }}
        >
          墨与蒸汽
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-brass-bright/70 text-sm sm:text-base tracking-[0.2em] mb-6"
        >
          INK · THOUGHT · STEAM
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-chinese text-muted text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
        >
          以文字为墨，以思想为蒸汽。<br />
          这里收录我的作文与学习笔记，记录成长的轨迹。
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center gap-4 justify-center flex-wrap"
        >
          <Link
            href="/articles"
            className="px-8 py-3 font-chinese text-sm tracking-wider border border-brass-bright/50 text-brass-bright hover:bg-brass-bright/10 hover:border-brass-bright transition-all duration-300 relative group"
          >
            <span className="absolute inset-0 bg-brass-bright/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            浏览文章
          </Link>
          <Link
            href="/about"
            className="px-8 py-3 font-chinese text-sm tracking-wider text-muted hover:text-parchment transition-colors duration-300"
          >
            关于我 →
          </Link>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 flex items-center gap-3 justify-center"
        >
          <div className="h-px w-8 bg-brass-bright/20" />
          <div className="w-1.5 h-1.5 rotate-45 border border-brass-bright/30" />
          <div className="h-px w-8 bg-brass-bright/20" />
        </motion.div>
      </div>
    </section>
  )
}
