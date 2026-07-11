import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumb } from '@/components/Breadcrumb'
import { getAllBlogPostsSorted } from '@/lib/blog/posts'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  return generateSEOMetadata({
    title: 'Flooring Tips & Guides | Summit Flooring Blog',
    description:
      'Practical flooring tips, cost guides, and Denver homeowner resources from Summit Flooring — hardwood, LVP, refinishing, and Colorado climate considerations.',
    keywords: [
      'flooring blog Denver',
      'hardwood tips',
      'LVP guide',
      'floor refinishing cost',
      'Colorado flooring',
    ],
    canonical: '/blog',
    useTitleAndDescriptionAsFull: true,
  })
}

function formatListDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPage() {
  const posts = getAllBlogPostsSorted()

  return (
    <div className="bg-white">
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
            ]}
          />
        </div>
      </div>
      <section className="border-b border-gray-100 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Flooring Tips, Cost Guides &amp; Denver Homeowner Resources
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-text-light sm:text-xl">
            Straightforward guides on hardwood, LVP, refinishing, and what actually works in Colorado homes.
          </p>
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-primary/30 hover:shadow-lg"
                >
                  <div className="relative aspect-video bg-gray-100">
                    {post.featuredImage ? (
                      <Image
                        src={post.featuredImage}
                        alt={post.title}
                        fill
                        className="object-cover transition duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-text-muted">
                        Summit Flooring
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-3 inline-block w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {post.category}
                    </span>
                    <h2 className="text-xl font-bold text-primary transition group-hover:text-primary-600">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-text-light line-clamp-3">{post.description}</p>
                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-gray-100 pt-4">
                      <time className="text-sm text-text-muted" dateTime={post.publishedDate}>
                        {formatListDate(post.publishedDate)}
                      </time>
                      <span className="text-sm font-semibold text-primary group-hover:underline">
                        Read More →
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          {posts.length === 0 && (
            <p className="py-16 text-center text-text-light">No articles yet. Check back soon.</p>
          )}
        </div>
      </section>
    </div>
  )
}
