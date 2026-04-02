import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ParticleField from '@/components/effects/ParticleField'

export const metadata: Metadata = {
  title: {
    default: '墨与蒸汽 · 个人文集',
    template: '%s · 墨与蒸汽',
  },
  description: '记录思想，留存文字。作文与学习笔记的个人空间。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen flex flex-col">
        <ParticleField />
        <Header />
        <main className="flex-1 relative z-10 pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
