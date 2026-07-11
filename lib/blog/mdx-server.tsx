import type { ComponentType, ReactNode } from 'react'
import { evaluate } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import remarkGfm from 'remark-gfm'

const MID_CTA_MARKER = '<!--MID_CTA-->'

async function compileMdxFragment(source: string): Promise<ComponentType<object>> {
  const trimmed = source.trim()
  if (!trimmed) {
    const Empty = () => null
    return Empty
  }
  const mod = await evaluate(trimmed, {
    ...runtime,
    format: 'mdx',
    development: process.env.NODE_ENV === 'development',
    remarkPlugins: [remarkGfm],
  })
  return mod.default as ComponentType<object>
}

export async function renderBlogMdx(
  content: string,
  midArticleCta: ReactNode,
): Promise<ReactNode> {
  if (!content.includes(MID_CTA_MARKER)) {
    const Body = await compileMdxFragment(content)
    return (
      <>
        <Body />
        {midArticleCta}
      </>
    )
  }

  const [before, ...afterParts] = content.split(MID_CTA_MARKER)
  const after = afterParts.join(MID_CTA_MARKER).trim()
  const Before = await compileMdxFragment(before)
  const After = after.trim() ? await compileMdxFragment(after) : null

  return (
    <>
      <Before />
      {midArticleCta}
      {After ? <After /> : null}
    </>
  )
}
