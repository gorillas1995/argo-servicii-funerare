import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogArticle } from '@/components/blog-article'
import { blogPosts, getBlogPost } from '@/lib/blog'
import { siteName, siteUrl } from '@/lib/site'

/** Published articles are the only indexable routes under /blog. */
export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  const canonical = `${siteUrl}/blog/${post.slug}`

  return {
    title: { absolute: post.metaTitle },
    description: post.description,
    alternates: { canonical },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: canonical,
      siteName,
      locale: 'ro_RO',
      type: 'article',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [{ url: '/hero-funer.png', alt: 'Crini albi — Agenția Funerară Argo' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.description,
      images: ['/hero-funer.png'],
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()
  return <BlogArticle post={post} />
}
