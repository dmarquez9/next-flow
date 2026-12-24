import type { Metadata } from 'next'

import {
  emptyPageSettings,
  emptySiteSettings,
} from '@/modules/settings/schema'

import { getPageSettings, getSiteSettings } from './db/settings'

export const DEFAULT_SITE_NAME = 'NextFlow'
export const DEFAULT_DESCRIPTION = 'Crea y diseña páginas visualmente'

// Uploaded images have relative URLs, but social networks need absolute ones
function getMetadataBase(siteUrl: string) {
  const base = siteUrl || process.env.NEXTAUTH_URL
  return base && URL.canParse(base) ? new URL(base) : undefined
}

// Applies to every route, the editor included
export async function getRootMetadata(): Promise<Metadata> {
  let favicon = ''
  try {
    favicon = (await getSiteSettings()).favicon
  } catch (error) {
    console.error('Error fetching settings:', error)
  }

  return {
    title: DEFAULT_SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    icons: { icon: favicon || '/favicon.ico' },
  }
}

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
    metadataBase: getMetadataBase(site.siteUrl),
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
