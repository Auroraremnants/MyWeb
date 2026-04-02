'use client'

import { useState } from 'react'
import SteampunkBorder from '@/components/ui/SteampunkBorder'

const TEMPLATE = `---
title: "文章标题"
date: "${new Date().toISOString().split('T')[0]}"
category: "作文"
tags: ["标签1", "标签2"]
excerpt: "文章摘要..."
featured: false
---

正文内容从这里开始...
`

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [filename, setFilename] = useState('new-article.md')
  const [content, setContent] = useState(TEMPLATE)
  const [status, setStatus] = useState<'idle' | 'saving' | 'ok' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const unlock = () => {
    if (password.trim()) setUnlocked(true)
  }

  const save = async () => {
    setStatus('saving')
    setErrorMsg('')
    try {
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ filename, content }),
      })
      if (res.ok) {
        setStatus('ok')
      } else {
        const data = await res.json()
        setErrorMsg(data.error ?? '保存失败')
        setStatus('error')
      }
    } catch {
      setErrorMsg('网络错误')
      setStatus('error')
    }
  }

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 flex flex-col items-center gap-6">
        <h1 className="font-display text-brass-bright text-xl tracking-widest">ADMIN</h1>
        <p className="font-chinese text-muted text-sm text-center">
          注意：此功能仅在本地开发环境有效。<br />
          Vercel 部署时请直接编辑 .md 文件后推送 Git。
        </p>
        <SteampunkBorder className="w-full p-6 flex flex-col gap-4">
          <input
            type="password"
            placeholder="输入管理密码"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && unlock()}
            className="w-full bg-ink-deep border border-brass-bright/20 text-parchment px-4 py-2 text-sm font-chinese focus:outline-none focus:border-brass-bright/60"
          />
          <button
            onClick={unlock}
            className="w-full py-2 border border-brass-bright/50 text-brass-bright font-chinese text-sm hover:bg-brass-bright/10 transition-colors"
          >
            进入
          </button>
        </SteampunkBorder>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-brass-bright text-lg tracking-widest">文章编辑器</h1>
        <p className="text-xs text-muted font-gothic">本地开发模式</p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <label className="font-chinese text-muted text-sm whitespace-nowrap">文件名：</label>
          <input
            value={filename}
            onChange={e => setFilename(e.target.value)}
            placeholder="my-article.md"
            className="flex-1 bg-ink-deep border border-brass-bright/20 text-parchment px-3 py-1.5 text-sm font-gothic focus:outline-none focus:border-brass-bright/60"
          />
        </div>

        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={28}
          className="w-full bg-ink-deep border border-brass-bright/20 text-parchment px-4 py-3 text-sm font-gothic leading-relaxed focus:outline-none focus:border-brass-bright/40 resize-y"
          spellCheck={false}
        />

        <div className="flex items-center gap-4">
          <button
            onClick={save}
            disabled={status === 'saving'}
            className="px-8 py-2 border border-brass-bright/50 text-brass-bright font-chinese text-sm hover:bg-brass-bright/10 transition-colors disabled:opacity-50"
          >
            {status === 'saving' ? '保存中...' : '保存文章'}
          </button>
          {status === 'ok' && <span className="text-sm font-chinese text-green-400">✓ 已保存</span>}
          {status === 'error' && <span className="text-sm font-chinese text-vermillion">✗ {errorMsg}</span>}
        </div>
      </div>
    </div>
  )
}
