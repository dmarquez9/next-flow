import type { SettingsField } from './components/SettingsForm'
import type { PageSettings, SiteSettings } from './schema'

export const pageFields: SettingsField<PageSettings>[] = [
  {
    name: 'title',
    label: 'Title',
    description: 'Shown in the browser tab and in search results.',
  },
  { name: 'description', label: 'Description', type: 'textarea' },
  {
    name: 'keywords',
    label: 'Keywords',
    placeholder: 'design, web, builder',
    description: 'Separate them with commas.',
  },
  {
    name: 'ogImage',
    label: 'Social image',
    type: 'image',
    placeholder: 'https://example.com/image.png',
    description: 'Shown when the page is shared. 1200 × 630 px works best.',
  },
  {
    name: 'canonicalUrl',
    label: 'Canonical URL',
    placeholder: 'https://example.com/page',
    description: 'Only needed if this content also lives at another address.',
  },
  {
    name: 'noIndex',
    label: 'Hide from search engines',
    type: 'switch',
    description: 'Asks search engines not to list this page.',
  },
]

export const siteFields: SettingsField<SiteSettings>[] = [
  {
    name: 'siteName',
    label: 'Site name',
    placeholder: 'NextFlow',
    description: 'Also the title of pages that have none.',
  },
  {
    name: 'titleTemplate',
    label: 'Title template',
    placeholder: '%s | NextFlow',
    description: '%s is replaced with the page title.',
  },
  {
    name: 'siteUrl',
    label: 'Site URL',
    placeholder: 'https://example.com',
    description: 'Used to build the canonical URL of each page.',
  },
  {
    name: 'favicon',
    label: 'Favicon',
    type: 'image',
    placeholder: 'https://example.com/favicon.png',
    description: 'The icon in the browser tab. Use a square image.',
  },
  { name: 'description', label: 'Default description', type: 'textarea' },
  {
    name: 'keywords',
    label: 'Default keywords',
    placeholder: 'design, web, builder',
    description: 'Separate them with commas.',
  },
  {
    name: 'ogImage',
    label: 'Default social image',
    type: 'image',
    placeholder: 'https://example.com/image.png',
    description: 'Used when a page has no image of its own.',
  },
  {
    name: 'noIndex',
    label: 'Hide the whole site',
    type: 'switch',
    description: 'Asks search engines not to list any page.',
  },
]
