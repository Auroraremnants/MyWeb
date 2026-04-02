import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="font-chinese text-2xl text-brass-bright font-bold mt-8 mb-4">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-chinese text-xl text-brass-bright font-semibold mt-6 mb-3 border-l-2 border-vermillion pl-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-chinese text-lg text-parchment font-medium mt-5 mb-2">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="font-chinese leading-relaxed mb-4 text-parchment/90">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-brass-mid bg-ink-mid/30 px-5 py-3 my-4 italic text-muted">
        {children}
      </blockquote>
    ),
    ul: ({ children }) => <ul className="list-none space-y-1 mb-4 pl-4">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-4 pl-4 font-chinese">{children}</ol>,
    li: ({ children }) => (
      <li className="font-chinese text-parchment/90 flex items-start gap-2">
        <span className="text-brass-bright mt-1 text-xs">◆</span>
        <span>{children}</span>
      </li>
    ),
    strong: ({ children }) => <strong className="text-parchment font-semibold">{children}</strong>,
    em: ({ children }) => <em className="text-muted italic">{children}</em>,
    hr: () => <hr className="border-none h-px bg-gradient-to-r from-transparent via-brass-bright/30 to-transparent my-8" />,
    table: ({ children }) => (
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm font-chinese">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border border-brass-bright/20 bg-ink-surface px-4 py-2 text-brass-bright text-left font-medium">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-brass-bright/10 px-4 py-2 text-parchment/80">{children}</td>
    ),
    ...components,
  }
}
