import { HOME_SLUG } from '@/lib/constants'
import { getPageContent } from '@/lib/db/page'
import { hasContent } from '@/lib/utils'
import RenderPage from '@/modules/editor/components/RenderPage'

import DefaultHome from './DefaultHome'

export default async function HomePage() {
  const content = await getPageContent(HOME_SLUG)

  return hasContent(content) ? (
    <RenderPage content={content} />
  ) : (
    <DefaultHome />
  )
}
