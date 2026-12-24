import { cache } from 'react'

import {
  emptyPageSettings,
  emptySiteSettings,
  PageSettings,
  pageSettingsSchema,
  parseSettings,
  SiteSettings,
  siteSettingsSchema,
} from '@/modules/settings/schema'

import { prisma } from './prisma'

const SITE_SETTINGS_ID = 'global'

// Cached per request: the root layout and the page both need it
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const row = await prisma.siteSettings.findUnique({
    where: { id: SITE_SETTINGS_ID },
    select: { settings: true },
  })

  return parseSettings(siteSettingsSchema, emptySiteSettings, row?.settings)
})

export async function saveSiteSettings(settings: SiteSettings) {
  await prisma.siteSettings.upsert({
    where: { id: SITE_SETTINGS_ID },
    create: { id: SITE_SETTINGS_ID, settings },
    update: { settings },
  })
}

// Returns null when the page doesn't exist
export async function getPageSettings(
  slug: string
): Promise<PageSettings | null> {
  const page = await prisma.page.findUnique({
    where: { slug },
    select: { settings: true },
  })

  return page
    ? parseSettings(pageSettingsSchema, emptyPageSettings, page.settings)
    : null
}

// Returns false when the page doesn't exist
export async function savePageSettings(slug: string, settings: PageSettings) {
  const { count } = await prisma.page.updateMany({
    where: { slug },
    data: { settings },
  })

  return count > 0
}
