import type { Metadata } from 'next'

import {
  emptyPageSettings,
  emptySiteSettings,
} from '@/modules/settings/schema'

import { getPageSettings, getSiteSettings } from './db/settings'

export const DEFAULT_SITE_NAME = 'NextFlow'
export const DEFAULT_DESCRIPTION = 'Crea y diseña páginas visualmente'

async function loadSettings(slug: string) {
  try {
    const [site, page] = await Promise.all([
      getSiteSettings(),
      getPageSettings(slug),
    ])
    return { site, page: page ?? emptyPageSettings }
  } catch (error) {
    console.error('Error fetching settings:', error)
    return { site: emptySiteSettings, page: emptyPageSettings }
  }
}

// Page settings win; anything left empty falls back to the global settings
export async function getPageMetadata(
  slug: string,
  path: string
): Promise<Metadata> {
  const { page, site } = await loadSettings(slug)

  const siteName = site.siteName || DEFAULT_SITE_NAME
  const template = site.titleTemplate || `%s | ${siteName}`
  const title = page.title
    ? template.replaceAll('%s', () => page.title)
    : siteName
  const description =
    page.description || site.description || DEFAULT_DESCRIPTION
  const image = page.ogImage || site.ogImage
  const canonical =
    page.canonicalUrl ||
    (site.siteUrl ? new URL(path, site.siteUrl).toString() : undefined)

  return {
    title: { absolute: title },
    description,
    keywords: page.keywords || site.keywords || undefined,
    alternates: canonical ? { canonical } : undefined,
    robots:
      page.noIndex || site.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'website',
      siteName,
      title,
      description,
      url: canonical,
      images: image || undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image || undefined,
    },
  }
}
