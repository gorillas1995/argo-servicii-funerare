import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog'
import { allSlugs } from '@/lib/pages'
import { siteUrl } from '@/lib/site'

/** Newest article edit, so the blog index stays fresh when a post changes. */
const blogUpdated = blogPosts.reduce(
  (latest, post) => (post.dateModified > latest ? post.dateModified : latest),
  blogPosts[0].dateModified,
)

/** Sitemap kept in sync with real routes: home, lib/pages slugs, blog index, and articles. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1, changeFrequency: 'weekly' },
    ...allSlugs.map((slug) => ({
      url: `${siteUrl}/${slug}`,
      priority: 0.8 as const,
      changeFrequency: 'monthly' as const,
    })),
    {
      url: `${siteUrl}/blog`,
      priority: 0.7,
      changeFrequency: 'weekly',
      lastModified: blogUpdated,
    },
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      priority: 0.6 as const,
      changeFrequency: 'monthly' as const,
      lastModified: post.dateModified,
    })),
  ]
}
