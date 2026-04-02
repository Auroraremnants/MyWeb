import type { Metadata } from 'next'
import GearDecoration from '@/components/effects/GearDecoration'
import SteampunkBorder from '@/components/ui/SteampunkBorder'

export const metadata: Metadata = { title: '关于' }

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="relative mb-10">
        <GearDecoration position="top-right" />
        <p className="font-gothic text-brass-bright/50 text-xs tracking-[0.3em] mb-2">ABOUT</p>
        <h1 className="font-chinese text-4xl text-parchment font-bold mb-3">关于我</h1>
        <div className="ink-divider mt-4" />
      </div>

      <SteampunkBorder className="p-8" hover={false}>
        <div className="prose-ink space-y-6">
          <p className="font-chinese text-lg leading-relaxed text-parchment">
            你好，欢迎来到这片由墨水与蒸汽构筑的文字空间。
          </p>

          <p className="font-chinese leading-relaxed text-muted">
            这里是我记录思想的地方。我喜欢写作，喜欢学习，喜欢把脑海中那些飘忽的念头化为文字，
            让它们在这台古老的机器上留下印记。
          </p>

          <div className="ink-divider" />

          <div>
            <h2 className="font-chinese text-brass-bright text-lg mb-3 border-l-2 border-vermillion pl-3">
              这里有什么
            </h2>
            <ul className="space-y-2 font-chinese text-muted">
              <li className="flex items-start gap-2">
                <span className="text-vermillion mt-1">◆</span>
                <span><strong className="text-parchment">作文</strong> — 散文、随笔、对生活的观察与感悟</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brass-bright mt-1">◆</span>
                <span><strong className="text-parchment">学习文章</strong> — 读书笔记、技术学习、知识整理</span>
              </li>
            </ul>
          </div>

          <div className="ink-divider" />

          <p className="font-chinese text-muted text-sm italic">
            "以文字为墨，以思想为蒸汽，驱动这台古老的机器。"
          </p>
        </div>
      </SteampunkBorder>
    </div>
  )
}
