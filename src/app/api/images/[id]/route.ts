import { errorResponse } from '@/lib/api'
import { HTTP_STATUS } from '@/lib/constants'
import { prisma } from '@/lib/db/prisma'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const image = await prisma.image.findUnique({ where: { id } })

    if (!image) {
      return errorResponse('Image not found.', HTTP_STATUS.NOT_FOUND)
    }

    return new Response(image.data, {
      headers: {
        'Content-Type': image.contentType,
        // Images never change: each upload gets a new id
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    console.error('Error fetching image:', error)
    return errorResponse('Server error.', HTTP_STATUS.INTERNAL_SERVER_ERROR)
  }
}
