import { z } from 'zod'

import { isUploadedImage } from '@/lib/images'

const text = (max: number) =>
  z.string().trim().max(max, { message: `Use at most ${max} characters` })

const isHttpUrl = (value: string) =>
  URL.canParse(value) && /^https?:$/.test(new URL(value).protocol)

const optionalUrl = text(2048).refine((value) => !value || isHttpUrl(value), {
  message: 'Enter a full URL, starting with https://',
})

const optionalImage = text(2048).refine(
  (value) => !value || isUploadedImage(value) || isHttpUrl(value),
  { message: 'Upload an image or enter a full URL, starting with https://' }
)

// Fields that a page can override
const sharedFields = {
  description: text(300),
  keywords: text(300),
  ogImage: optionalImage,
  noIndex: z.boolean(),
}

export const siteSettingsSchema = z.object({
  siteName: text(80),
  titleTemplate: text(120).refine((value) => !value || value.includes('%s'), {
    message: 'Include %s where the page title goes',
  }),
  siteUrl: optionalUrl,
  favicon: optionalImage,
  ...sharedFields,
})

export const pageSettingsSchema = z.object({
  title: text(120),
  canonicalUrl: optionalUrl,
  ...sharedFields,
})

export type SiteSettings = z.infer<typeof siteSettingsSchema>
export type PageSettings = z.infer<typeof pageSettingsSchema>

const emptyShared = {
  description: '',
  keywords: '',
  ogImage: '',
  noIndex: false,
}

export const emptySiteSettings: SiteSettings = {
  siteName: '',
  titleTemplate: '',
  siteUrl: '',
  favicon: '',
  ...emptyShared,
}

export const emptyPageSettings: PageSettings = {
  title: '',
  canonicalUrl: '',
  ...emptyShared,
}

// Stored JSON may predate newer fields, so missing ones fall back to empty
export function parseSettings<T extends object>(
  schema: z.ZodType<T>,
  empty: T,
  stored: unknown
): T {
  const result = schema.safeParse({ ...empty, ...(stored as object | null) })
  return result.success ? result.data : empty
}
