import { NextResponse } from 'next/server'

import { errorResponse, withSession } from '@/lib/api'
import { HTTP_STATUS } from '@/lib/constants'
import { prisma } from '@/lib/db/prisma'
import { detectImageType, IMAGE_PATH, MAX_IMAGE_SIZE } from '@/lib/images'

export async function POST(req: Request) {
  return withSession(async () => {
    const formData = await req.formData().catch(() => null)
    const file = formData?.get('file')

    if (!(file instanceof File)) {
      return errorResponse('Missing file.', HTTP_STATUS.BAD_REQUEST)
    }
    if (file.size > MAX_IMAGE_SIZE) {
      return errorResponse(
        'The image must be 4 MB or smaller.',
        HTTP_STATUS.BAD_REQUEST
      )
    }

    const data = new Uint8Array(await file.arrayBuffer())
    const contentType = detectImageType(data)
    if (!contentType) {
      return errorResponse(
        'Use a PNG, JPG, WebP, GIF or ICO image.',
        HTTP_STATUS.BAD_REQUEST
      )
    }

    const { id } = await prisma.image.create({
      data: { data, contentType },
      select: { id: true },
    })

    return NextResponse.json(
      { success: true, url: `${IMAGE_PATH}${id}` },
      { status: HTTP_STATUS.CREATED }
    )
  })
}
