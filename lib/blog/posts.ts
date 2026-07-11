import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export const BLOG_CONTENT_DIR = path.join(process.cwd(), 'content', 'blog')

export type BlogPostFrontmatter = {
  title: string
  description: string
  publishedDate: string
  author: string
  category: string
  /** Site-relative (e.g. /og-default.jpg) or absolute image URL */
  featuredImage?: string
}

export function getBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) return []
  return fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

export function getBlogPostSource(slug: string): {
  frontmatter: BlogPostFrontmatter
  content: string
} | null {
  const filePath = path.join(BLOG_CONTENT_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return {
    frontmatter: data as BlogPostFrontmatter,
    content,
  }
}

export type BlogPostListItem = BlogPostFrontmatter & { slug: string }

export function getAllBlogPostsSorted(): BlogPostListItem[] {
  return getBlogSlugs()
    .map((slug) => {
      const post = getBlogPostSource(slug)
      if (!post) return null
      return { slug, ...post.frontmatter }
    })
    .filter((p): p is BlogPostListItem => p !== null)
    .sort(
      (a, b) =>
        new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime(),
    )
}

export function estimateReadMinutes(mdxBody: string): number {
  const words = mdxBody.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
