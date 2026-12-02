import Link from 'next/link'
import type { ReactNode } from 'react'
import { BlogPostingJsonLd } from '@/components/json-ld'
import { blogPosts, formatBlogDate, type BlogPost } from '@/lib/blog'
import { phone, phoneHref } from '@/lib/site'

/** Same-site markdown links written in lib/blog.ts: [label](/path). */
const INTERNAL_LINK = /\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)/g

/** Turns author-written [label](/path) markers into links. Ignores any other markup. */
function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(INTERNAL_LINK)) {
    const index = match.index ?? 0
    if (index > last) nodes.push(text.slice(last, index))
    const label = match[1]
    const href = match[2]
    nodes.push(
      <Link key={`${href}-${index}`} href={href} className="font-medium text-primary underline decoration-border underline-offset-4 hover:decoration-primary">
        {label}
      </Link>,
    )
    last = index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return <>{nodes}</>
}

/** Article and blog-index cards share this reading width. */
const prose = 'measure text-base leading-relaxed text-body'

type BlogArticleProps = {
  post: BlogPost
}

/** Long-form article. Text only — no decorative hero — so the heading stays the LCP. */
export function BlogArticle({ post }: BlogArticleProps) {
  /* Service pages plus every other article, so the cluster links in both directions. */
  const related = [
    { href: '/servicii-funerare-bucuresti', label: 'Servicii funerare' },
    { href: '/preturi-servicii-funerare-bucuresti', label: 'Prețuri' },
    { href: '/pompe-funebre-bucuresti', label: 'Produse' },
    { href: '/informatii-servicii-funerare', label: 'Ghidul familiei' },
    { href: '/firma-pompe-funebre', label: 'Contact' },
    ...blogPosts
      .filter((item) => item.slug !== post.slug)
      .map((item) => ({ href: `/blog/${item.slug}`, label: item.navLabel })),
  ]

  return (
    <main className="bg-background text-ink">
      <BlogPostingJsonLd post={post} />
      <article className="container-site section-y">
        <nav aria-label="Breadcrumb" className="text-sm text-subtle">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1" role="list">
            <li>
              <Link href="/" className="hover:text-ink hover:underline">Acasă</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="hover:text-ink hover:underline">Blog</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{post.title}</li>
          </ol>
        </nav>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-medium text-brass">Agenția Funerară Argo</p>
          <h1 id="continut" tabIndex={-1} className="text-display mt-3">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-subtle">
            <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time>
          </p>
          <p className={`${prose} mt-6 text-lg`}>{post.excerpt}</p>
        </header>

        <div className="mt-10 max-w-3xl">
          {post.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-heading">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className={`${prose} mt-4`}>
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.list && (
                <List ordered={section.list.ordered} items={section.list.items} />
              )}
            </section>
          ))}

          <section className="mt-12" aria-labelledby="intrebari-frecvente">
            <h2 id="intrebari-frecvente" className="text-heading">Întrebări frecvente</h2>
            <div className="mt-6 grid gap-6">
              {post.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-title">{faq.question}</h3>
                  <p className={`${prose} mt-2`}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="mt-12 rounded-lg border border-border bg-muted p-6">
            <h2 className="text-title">Dispecerat non-stop</h2>
            <p className={`${prose} mt-3`}>
              Pentru o situație concretă, sunați la {phone}. Spuneți sectorul sau localitatea din Ilfov și locul în care s-a produs decesul.
            </p>
            <a href={phoneHref} className="mt-4 inline-flex min-h-12 items-center font-semibold text-primary underline decoration-border underline-offset-4">
              Sunați {phone}
            </a>
          </aside>

          <nav aria-label="Pagini utile" className="mt-12">
            <h2 className="text-heading">Pagini utile</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2" role="list">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-12 items-center text-base font-medium text-ink underline decoration-border underline-offset-4 hover:decoration-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
    </main>
  )
}

function List({ ordered, items }: { ordered: boolean; items: string[] }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag className={`${prose} mt-4 list-outside space-y-2 pl-5 ${ordered ? 'list-decimal' : 'list-disc'}`}>
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </Tag>
  )
}
