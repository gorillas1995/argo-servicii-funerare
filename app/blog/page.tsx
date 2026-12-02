import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts, formatBlogDate } from '@/lib/blog'
import { siteName, siteUrl } from '@/lib/site'

const title = 'Informații utile despre serviciile funerare'
const description =
  'Articole despre serviciile funerare din București, documentele după un deces și ajutorul de deces. Ghiduri scrise de Agenția Funerară Argo.'

export const metadata: Metadata = {
  title: { absolute: `${title} | ${siteName}` },
  description,
  alternates: { canonical: `${siteUrl}/blog` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/blog`,
    siteName,
    locale: 'ro_RO',
    type: 'website',
    images: [{ url: '/hero-funer.png', alt: 'Crini albi — Agenția Funerară Argo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/hero-funer.png'],
  },
}

/** Existing family guide, kept as its own URL and listed beside the new articles. */
const guide = {
  href: '/informatii-servicii-funerare',
  title: 'Ce trebuie să faceți dacă vă confruntați cu decesul cuiva apropiat',
  excerpt:
    'Pașii imediat după deces, acasă sau la spital, termenele de declarare și documentele pentru Starea Civilă.',
}

/** Blog index — linked from the footer and the mobile menu. */
export default function BlogIndexPage() {
  return (
    <main className="bg-background text-ink">
      <div className="container-site section-y">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-brass">Blog</p>
          <h1 id="continut" tabIndex={-1} className="text-display mt-3">
            {title}
          </h1>
          <p className="measure mt-5 text-body">
            Texte despre organizarea unui serviciu funerar în București, actele de după un deces și ajutorul de deces (ajutorul de înmormântare). Pentru o situație urgentă, sunați la 0785.165.165.
          </p>
        </header>

        <ul className="mt-10 grid gap-4 md:grid-cols-2" role="list">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <article className="h-full rounded-lg border border-border bg-surface p-6">
                <p className="text-sm text-subtle">
                  <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time>
                </p>
                <h2 className="text-title mt-3">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-body">{post.excerpt}</p>
              </article>
            </li>
          ))}
          <li>
            <article className="h-full rounded-lg border border-border bg-surface p-6">
              <p className="text-sm text-subtle">Ghid practic</p>
              <h2 className="text-title mt-3">
                <Link href={guide.href} className="hover:underline">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-body">{guide.excerpt}</p>
            </article>
          </li>
        </ul>
      </div>
    </main>
  )
}
