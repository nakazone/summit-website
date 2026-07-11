import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/Breadcrumb'
import { JsonLd } from '@/components/JsonLd'
import { BlogRelatedServices } from '@/components/blog/BlogRelatedServices'
import { MidArticleCta } from '@/components/blog/MidArticleCta'
import { renderBlogMdx } from '@/lib/blog/mdx-server'
import { estimateReadMinutes, getBlogPostSource, getBlogSlugs } from '@/lib/blog/posts'
import { buildBlogPostingSchema } from '@/lib/schemas/blogPostingSchema'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

const MID_CTA_MARKER_REGEX = /<!--MID_CTA-->/g

export const dynamicParams = false

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = getBlogPostSource(params.slug)
  if (!post) return {}

  const { title, description } = post.frontmatter
  return generateSEOMetadata({
    title,
    description,
    keywords: ['Denver flooring', 'Summit Flooring', 'hardwood', 'LVP', 'Colorado'],
    canonical: `/blog/${params.slug}`,
    image: post.frontmatter.featuredImage,
    useTitleAndDescriptionAsFull: true,
  })
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const data = getBlogPostSource(params.slug)
  if (!data) notFound()

  const { frontmatter, content } = data
  const { title, description, publishedDate, author, category, featuredImage } = frontmatter
  const readMinutes = estimateReadMinutes(content.replace(MID_CTA_MARKER_REGEX, ''))

  const publishedIso = new Date(publishedDate).toISOString()
  const blogPostingLd = buildBlogPostingSchema({
    headline: title,
    description,
    author,
    datePublished: publishedIso,
    dateModified: publishedIso,
    image: featuredImage ?? null,
    urlPathOrAbsolute: `/blog/${params.slug}`,
  })

  const body = await renderBlogMdx(content, <MidArticleCta />)

  return (
    <div className="bg-white">
      <JsonLd schema={blogPostingLd} />

      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-3 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: title, path: `/blog/${params.slug}` },
            ]}
          />
        </div>
      </div>

      <article className="pb-16 lg:pb-20">
        {featuredImage && (
          <div className="relative aspect-[21/9] w-full max-h-[min(50vh,420px)] bg-gray-100">
            <Image
              src={featuredImage}
              alt={title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        )}

        <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {category}
          </span>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-light">
            <time dateTime={publishedIso}>
              {new Date(publishedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span aria-hidden>·</span>
            <span>By {author}</span>
            <span aria-hidden>·</span>
            <span>{readMinutes} min read</span>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 pb-8 sm:px-6 lg:px-8">
          <div
            className={[
              'prose prose-lg max-w-none prose-headings:text-primary prose-a:text-primary',
              'prose-img:rounded-lg prose-table:text-sm prose-th:border prose-th:border-gray-300 prose-th:bg-gray-50 prose-th:px-3 prose-th:py-2',
              'prose-td:border prose-td:border-gray-200 prose-td:px-3 prose-td:py-2',
            ].join(' ')}
          >
            {body}
          </div>

          <BlogRelatedServices />

          <p className="mt-10 text-center">
            <Link href="/blog" className="text-sm font-semibold text-primary hover:underline">
              ← Back to all articles
            </Link>
          </p>
        </div>
      </article>
    </div>
  )
}
