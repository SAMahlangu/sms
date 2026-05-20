import { NextRequest, NextResponse } from 'next/server'

function addCORSHeaders(response: NextResponse) {
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return response
}

export async function OPTIONS() {
  return addCORSHeaders(new NextResponse(null, { status: 200 }))
}

export async function POST(_request: NextRequest) {
  try {
    console.log('🚪 LOGOUT ATTEMPT - User logging out')

    // Clear authentication cookies
    const response = NextResponse.json(
      {
        message: 'Logged out successfully',
        data: {
          success: true,
        },
      },
      { status: 200 }
    )

    // Clear cookies
    response.cookies.set('accessToken', '', { maxAge: 0, path: '/' })
    response.cookies.set('refreshToken', '', { maxAge: 0, path: '/' })

    // Also set headers to clear localStorage (client-side will handle this)
    response.headers.set('X-Clear-Session', 'true')

    console.log('✅ LOGOUT SUCCESSFUL - Session cleared')

    return addCORSHeaders(response)
  } catch (error) {
    console.error('❌ Logout error:', error)
    return addCORSHeaders(
      NextResponse.json(
        { error: 'Failed to logout' },
        { status: 500 }
      )
    )
  }
}
