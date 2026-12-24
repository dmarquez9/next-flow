import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

import { errorResponse, withSession } from '@/lib/api'
import { HTTP_STATUS } from '@/lib/constants'
import { getSiteSettings, saveSiteSettings } from '@/lib/db/settings'
import { siteSettingsSchema } from '@/modules/settings/schema'

export async function GET() {
  return withSession(async () =>
    NextResponse.json({ success: true, settings: await getSiteSettings() })
  )
}

export async function PUT(req: Request) {
  return withSession(async () => {
    const body = await req.json().catch(() => null)
    const result = siteSettingsSchema.safeParse(body)
    if (!result.success) {
      return errorResponse('Invalid settings.', HTTP_STATUS.BAD_REQUEST)
    }

    await saveSiteSettings(result.data)
    // Every page inherits these
    revalidatePath('/', 'layout')

    return NextResponse.json({ success: true, settings: result.data })
  })
}
