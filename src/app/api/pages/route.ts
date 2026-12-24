import { NextResponse } from 'next/server'

import { errorResponse, withSession } from '@/lib/api'
import { HTTP_STATUS } from '@/lib/constants'
import { prisma } from '@/lib/db/prisma'

export async function POST(req: Request) {
  return withSession(async () => {
    const { content, slug } = await req.json()

    if (!slug || !content) {
      return errorResponse('Missing slug or content.', HTTP_STATUS.BAD_REQUEST)
    }

    // Check if the page already exists
    const existingPage = await prisma.page.findUnique({
      where: { slug },
      select: { id: true },
    })

    if (existingPage) {
      // Update existing page
      await prisma.page.update({
        where: { slug },
        data: { content },
        select: { id: true },
      })
      return NextResponse.json(
        { success: true, message: 'Page updated successfully.' },
        { status: HTTP_STATUS.OK }
      )
    }

    // Create new page
    await prisma.page.create({
      data: { slug, content },
      select: { id: true },
    })
    return NextResponse.json(
      { success: true, message: 'Page created successfully.' },
      { status: HTTP_STATUS.CREATED }
    )
  })
}
