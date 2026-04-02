import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(req: NextRequest) {
  const password = req.headers.get('x-admin-password')
  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { filename, content } = await req.json()

  if (!filename || typeof filename !== 'string' || !/^[\w\u4e00-\u9fa5-]+\.mdx?$/.test(filename)) {
    return NextResponse.json({ error: 'Invalid filename' }, { status: 400 })
  }

  const filePath = path.join(process.cwd(), 'content/articles', filename)
  fs.writeFileSync(filePath, content, 'utf-8')

  return NextResponse.json({ ok: true })
}
