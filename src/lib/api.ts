import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'

import { authOptions } from './authOptions'
import { HTTP_STATUS } from './constants'

type HttpStatus = (typeof HTTP_STATUS)[keyof typeof HTTP_STATUS]

export function errorResponse(message: string, status: HttpStatus) {
  return NextResponse.json({ success: false, message }, { status })
}

// Runs the handler only for signed-in users and turns crashes into a 500
export async function withSession(handler: () => Promise<Response>) {
  try {
    if (!(await getServerSession(authOptions))) {
      return errorResponse('Unauthorized.', HTTP_STATUS.UNAUTHORIZED)
    }
    return await handler()
  } catch (error) {
    console.error('API error:', error)
    return errorResponse('Server error.', HTTP_STATUS.INTERNAL_SERVER_ERROR)
  }
}
