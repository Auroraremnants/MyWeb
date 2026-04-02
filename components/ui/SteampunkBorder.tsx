import { ReactNode } from 'react'
import clsx from 'clsx'

interface SteampunkBorderProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
}

export default function SteampunkBorder({ children, className, hover = true, glow = false }: SteampunkBorderProps) {
  return (
    <div
      className={clsx(
        'relative brass-border glass-card rounded-sm transition-all duration-300',
        hover && 'hover:border-brass-bright/60 hover:shadow-[0_0_20px_rgba(201,168,76,0.2)]',
        glow && 'animate-glow-pulse',
        className
      )}
    >
      {/* Corner ornaments */}
      <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-brass-bright/60" />
      <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-brass-bright/60" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-brass-bright/60" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-brass-bright/60" />
      {children}
    </div>
  )
}
