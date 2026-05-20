// src/app/api/auth/supabase-register/route.ts
import { registerUserWithSupabase } from '@/lib/supabase-auth'
import { studentRegisterSchema } from '@/lib/validation'
import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/auth/supabase-register
 * Register new student with Supabase Authentication
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validated = studentRegisterSchema.extend({
      email: require('zod').z.string().email(),
    }).parse({
      email: body.email,
      username: body.username,
      password: body.password,
      firstName: body.firstName,
      lastName: body.lastName,
      studentId: body.studentId,
    })

    // Check if user already exists (in Supabase)
    // This is handled by Supabase, but we could check our database too

    // Register via Supabase
    const result = await registerUserWithSupabase(
      validated.email,
      validated.password,
      {
        username: validated.username,
        firstName: validated.firstName || '',
        lastName: validated.lastName || '',
        role: 'STUDENT',
      }
    )

    // Also create Student profile if this is a student registration
    if (body.studentId) {
      // You might want to create student profile here
      // This would be done in registerUserWithSupabase or in a separate step
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          user: result.user,
          tokens: result.tokens,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    const message = (error as Error).message

    if (message.includes('already registered')) {
      return NextResponse.json(
        { error: 'Email or username already in use' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: message },
      { status: 400 }
    )
  }
}
