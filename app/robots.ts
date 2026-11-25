import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'

/**
 * Allow all crawlers, including Bingbot and AI search crawlers.
 * A single "*" rule already permits them; do not add a narrower disallow.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
