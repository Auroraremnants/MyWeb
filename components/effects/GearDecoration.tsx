interface GearProps {
  size?: number
  teeth?: number
  className?: string
  speed?: 'slow' | 'medium' | 'reverse'
  opacity?: number
}

function GearSVG({ size = 60, teeth = 8, className = '', speed = 'slow', opacity = 0.3 }: GearProps) {
  const r = size / 2
  const innerR = r * 0.55
  const toothH = r * 0.2
  const toothW = (2 * Math.PI * r) / (teeth * 3)

  const points: string[] = []
  for (let i = 0; i < teeth; i++) {
    const angle = (i / teeth) * Math.PI * 2
    const nextAngle = ((i + 0.5) / teeth) * Math.PI * 2
    const midAngle = ((i + 0.25) / teeth) * Math.PI * 2
    const midAngle2 = ((i + 0.75) / teeth) * Math.PI * 2

    const cos = Math.cos(angle), sin = Math.sin(angle)
    const ncos = Math.cos(nextAngle), nsin = Math.sin(nextAngle)
    const mcos = Math.cos(midAngle), msin = Math.sin(midAngle)
    const m2cos = Math.cos(midAngle2), m2sin = Math.sin(midAngle2)

    points.push(
      `${r * cos + r},${r * sin + r}`,
      `${(r + toothH) * mcos + r},${(r + toothH) * msin + r}`,
      `${(r + toothH) * m2cos + r},${(r + toothH) * m2sin + r}`,
      `${r * ncos + r},${r * nsin + r}`,
    )
  }

  const animClass = speed === 'slow'
    ? 'animate-gear-slow'
    : speed === 'reverse'
      ? 'animate-gear-reverse'
      : 'animate-gear-medium'

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`${animClass} ${className}`}
      style={{ opacity }}
    >
      <polygon
        points={points.join(' ')}
        fill="none"
        stroke="#a07830"
        strokeWidth="1.5"
      />
      <circle cx={r} cy={r} r={innerR} fill="none" stroke="#a07830" strokeWidth="1.5" />
      <circle cx={r} cy={r} r={r * 0.15} fill="#6b4f1a" />
    </svg>
  )
}

export default function GearDecoration({ position }: { position: 'top-right' | 'bottom-left' | 'inline' }) {
  if (position === 'inline') {
    return (
      <div className="flex items-center gap-2 my-4">
        <div className="ink-divider flex-1" />
        <GearSVG size={24} teeth={6} speed="medium" opacity={0.5} />
        <div className="ink-divider flex-1" />
      </div>
    )
  }

  if (position === 'top-right') {
    return (
      <div className="absolute top-4 right-4 pointer-events-none select-none">
        <div className="relative">
          <GearSVG size={80} teeth={10} speed="slow" opacity={0.25} />
          <div className="absolute -bottom-6 -left-6">
            <GearSVG size={50} teeth={7} speed="reverse" opacity={0.2} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute bottom-4 left-4 pointer-events-none select-none">
      <div className="relative">
        <GearSVG size={60} teeth={8} speed="medium" opacity={0.2} />
        <div className="absolute -top-4 right-[-30px]">
          <GearSVG size={40} teeth={6} speed="slow" opacity={0.15} />
        </div>
      </div>
    </div>
  )
}
