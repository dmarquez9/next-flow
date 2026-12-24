import { JSONContent } from '@tiptap/react'
import { notFound } from 'next/navigation'

import { HOME_SLUG } from '@/lib/constants'
import { getPageContent, getAllPageSlugs } from '@/lib/db/page'
import { getPageMetadata } from '@/lib/metadata'
import RenderPage from '@/modules/editor/components/RenderPage'

type Props = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return getPageMetadata(slug, `/${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const content = await getPageContent(slug)

  if (!content) return notFound()

  return <RenderPage content={content as JSONContent} />
}

export async function generateStaticParams() {
  const slugs = await getAllPageSlugs()

  // next.config.ts redirects /home to /
  return slugs.filter(({ slug }) => slug !== HOME_SLUG)
}

export const revalidate = 60
