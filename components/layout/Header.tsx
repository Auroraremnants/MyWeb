'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const navLinks = [
  { href: '/', label: '首页' },
  { href: '/articles', label: '文章' },
  { href: '/about', label: '关于' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-brass-bright/10 bg-ink-void/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 border border-brass-bright/40 rotate-45 flex items-center justify-center group-hover:border-brass-bright/80 transition-colors">
            <div className="w-3 h-3 bg-brass-bright/60 rotate-0 group-hover:bg-brass-bright transition-colors" />
          </div>
          <span className="font-display text-brass-bright text-sm tracking-widest hidden sm:block">
            INK & STEAM
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'px-4 py-2 text-sm font-chinese tracking-wider transition-all duration-200 relative',
                pathname === href
                  ? 'text-brass-bright'
                  : 'text-muted hover:text-parchment'
              )}
            >
              {label}
              {pathname === href && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-px bg-brass-bright" />
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
