import type { BlogPost } from '@/lib/blog'
import {
  getLocationPageUrl,
  locationPhoneIntl,
  type LocationNap,
} from '@/lib/locations'
import type { PageContent } from '@/lib/pages'
import { heroImages, phone, siteName, siteUrl } from '@/lib/site'

/** Next.js JSON-LD guidance: escape "<" so the payload cannot break out of the script. */
function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

/** Shared non-stop opening hours for every Argo location schema. */
const nonStopHours = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '00:00',
  closes: '23:59',
}

/**
 * Site-wide Organization (no postal address) — parent brand for location FuneralHome nodes.
 * Avoids conflicting NAP with per-page LocalBusiness schemas.
 */
export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    telephone: locationPhoneIntl,
    areaServed: [
      { '@type': 'City', name: 'București' },
      { '@type': 'AdministrativeArea', name: 'Ilfov' },
    ],
    description: `${siteName} oferă servicii funerare complete în București și Ilfov. Dispecerat non-stop la ${phone}.`,
  }

  return <JsonLd data={data} />
}

/** Site-wide WebSite node, linked to the organization. No search action: the site has no search box. */
export function WebSiteJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    inLanguage: 'ro-RO',
    description: `${siteName} oferă servicii funerare complete în București și Ilfov. Dispecerat non-stop la ${phone}.`,
    publisher: { '@id': `${siteUrl}/#organization` },
  }

  return <JsonLd data={data} />
}

/** @deprecated Prefer OrganizationJsonLd — kept as alias for any lingering imports. */
export const LocalBusinessJsonLd = OrganizationJsonLd

/**
 * Per-location FuneralHome schema with full NAP, hasMap, and parentOrganization link.
 */
export function LocationJsonLd({ location }: { location: LocationNap }) {
  const pageUrl = getLocationPageUrl(location)

  const data = {
    '@context': 'https://schema.org',
    '@type': ['FuneralHome', 'LocalBusiness'],
    '@id': `${pageUrl}#funeralhome`,
    name: location.name,
    url: pageUrl,
    telephone: locationPhoneIntl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.streetAddress,
      addressLocality: location.addressLocality,
      addressRegion: location.addressRegion,
      addressCountry: 'RO',
    },
    openingHoursSpecification: nonStopHours,
    hasMap: location.mapsUrl,
    parentOrganization: {
      '@id': `${siteUrl}/#organization`,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: location.addressRegion,
    },
  }

  return <JsonLd data={data} />
}

/** BreadcrumbList + optional FAQPage for an inner page. */
export function PageJsonLd({ page }: { page: PageContent }) {
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Acasă', item: siteUrl },
  ]

  if (page.isSector) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Sectoare',
      item: `${siteUrl}/firma-pompe-funebre`,
    })
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: page.breadcrumbLabel,
      item: `${siteUrl}/${page.slug}`,
    })
  } else {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: page.breadcrumbLabel,
      item: `${siteUrl}/${page.slug}`,
    })
  }

  const graphs: object[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ]

  if (page.faqs.length > 0) {
    graphs.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })
  }

  const data = {
    '@context': 'https://schema.org',
    '@graph': graphs,
  }

  return <JsonLd data={data} />
}

/** BlogPosting + breadcrumb + FAQ, matching the visible article. */
export function BlogPostingJsonLd({ post }: { post: BlogPost }) {
  const url = `${siteUrl}/blog/${post.slug}`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        inLanguage: 'ro-RO',
        mainEntityOfPage: url,
        image: `${siteUrl}${heroImages.desktop.src}`,
        author: {
          '@type': 'Organization',
          name: siteName,
          url: siteUrl,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: siteName,
          url: siteUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/logo.png`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Acasă', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  }

  return <JsonLd data={data} />
}
