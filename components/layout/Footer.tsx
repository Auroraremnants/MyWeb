import GearDecoration from '@/components/effects/GearDecoration'

export default function Footer() {
  return (
    <footer className="relative border-t border-brass-bright/10 mt-20 py-10 overflow-hidden">
      <GearDecoration position="bottom-left" />
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="ink-divider mb-6" />
        <p className="font-display text-brass-bright/60 text-xs tracking-widest mb-2">
          INK & STEAM
        </p>
        <p className="font-chinese text-muted text-sm">
          以文字为墨，以思想为蒸汽，驱动这台古老的机器。
        </p>
        <p className="text-muted/40 text-xs mt-4 font-gothic">
          © {new Date().getFullYear()} · All rights reserved
        </p>
      </div>
    </footer>
  )
}
