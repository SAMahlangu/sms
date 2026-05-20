// src/app/api/auth/me/route.ts
import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import { verifyToken, getTokenFromHeader } from '@/lib/auth'

function addCORSHeaders(response: NextResponse) {
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return response
}

export async function OPTIONS() {
  return addCORSHeaders(new NextResponse(null, { status: 200 }))
}

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('Authorization')
    const token = getTokenFromHeader(authHeader || '')

    if (!token) {
      return addCORSHeaders(
        NextResponse.json(
          { error: 'Missing authorization token' },
          { status: 401 },
        )
      )
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return addCORSHeaders(
        NextResponse.json(
          { error: 'Invalid or expired token' },
          { status: 401 },
        )
      )
    }

    const user = await db.findUnique('users', decoded.id)

    if (!user) {
      return addCORSHeaders(
        NextResponse.json(
          { error: 'User not found' },
          { status: 404 },
        )
      )
    }

    return addCORSHeaders(
      NextResponse.json(
        {
          data: {
            id: user.id,
            username: user.username,
            email: user.email,
            firstName: user.first_name,
            lastName: user.last_name,
            phone: user.phone,
            role: user.role,
          },
        },
        { status: 200 },
      )
    )
  } catch (error) {
    return addCORSHeaders(
      NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 },
      )
    )
  }
}
