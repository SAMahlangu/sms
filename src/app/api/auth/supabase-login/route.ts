// src/app/api/auth/supabase-login/route.ts
import { loginUserWithSupabase } from '@/lib/supabase-auth'
import { loginSchema } from '@/lib/validation'
import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/auth/supabase-login
 * Login with Supabase Authentication
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const { email, password } = loginSchema.extend({
      email: require('zod').z.string().email(),
    }).parse({
      email: body.email,
      password: body.password,
    })

    // Login via Supabase
    const result = await loginUserWithSupabase(email, password)

    return NextResponse.json(
      {
        success: true,
        data: {
          user: result.user,
          tokens: result.tokens,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    const message = (error as Error).message
    return NextResponse.json(
      { error: message },
      { status: error instanceof Error && message.includes('Auth error') ? 401 : 400 }
    )
  }
}
