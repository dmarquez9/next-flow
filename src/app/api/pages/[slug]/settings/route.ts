import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

import { errorResponse, withSession } from '@/lib/api'
import { HOME_SLUG, HTTP_STATUS } from '@/lib/constants'
import { getPageSettings, savePageSettings } from '@/lib/db/settings'
import { pageSettingsSchema } from '@/modules/settings/schema'

type Context = { params: Promise<{ slug: string }> }

export async function GET(_req: Request, { params }: Context) {
  return withSession(async () => {
    const { slug } = await params
    const settings = await getPageSettings(slug)

    return settings
      ? NextResponse.json({ success: true, settings })
      : errorResponse('Page not found.', HTTP_STATUS.NOT_FOUND)
  })
}

export async function PUT(req: Request, { params }: Context) {
  return withSession(async () => {
    const { slug } = await params
    const body = await req.json().catch(() => null)
    const result = pageSettingsSchema.safeParse(body)
    if (!result.success) {
      return errorResponse('Invalid settings.', HTTP_STATUS.BAD_REQUEST)
    }

    if (!(await savePageSettings(slug, result.data))) {
      return errorResponse('Page not found.', HTTP_STATUS.NOT_FOUND)
    }
    revalidatePath(slug === HOME_SLUG ? '/' : `/${slug}`)

    return NextResponse.json({ success: true, settings: result.data })
  })
}
