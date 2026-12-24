import HomePage from '@/components/HomePage'
import { HOME_SLUG } from '@/lib/constants'
import { getPageMetadata } from '@/lib/metadata'

export function generateMetadata() {
  return getPageMetadata(HOME_SLUG, '/')
}

export default function Page() {
  return <HomePage />
}

export const revalidate = 60
