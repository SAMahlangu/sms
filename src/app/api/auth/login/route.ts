// src/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import { generateAccessToken, generateRefreshToken } from '@/lib/auth'
import { loginSchema } from '@/lib/validation'
import bcrypt from 'bcryptjs'

function addCORSHeaders(response: NextResponse) {
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return response
}

export async function OPTIONS() {
  return addCORSHeaders(new NextResponse(null, { status: 200 }))
}

export async function POST(request: NextRequest) {
  try {
    console.log('🔐 LOGIN ATTEMPT - Received request')
    
    const body = await request.json()
    console.log('📝 Login body:', { username: body.username, password: '***' })
    
    const validated = loginSchema.parse(body)
    console.log('✅ Validation passed for username:', validated.username)

    console.log('🔍 Searching database for user...')
    const user = await db.findByField('users', 'username', validated.username)
    console.log('📊 Database query result:', user ? `User found: ${user.username}` : 'User NOT found')

    if (!user) {
      console.log('❌ Authentication failed: User not found -', validated.username)
      return addCORSHeaders(
        NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 },
        )
      )
    }

    console.log('🔑 Comparing passwords...')
    const passwordValid = await bcrypt.compare(validated.password, user.password_hash)
    console.log('🔐 Password valid:', passwordValid)
    if (!passwordValid) {
      console.log('❌ Authentication failed: Invalid password for user -', validated.username)
      return addCORSHeaders(
        NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 },
        )
      )
    }

    console.log('✔️ User account active status:', user.is_active)
    if (!user.is_active) {
      console.log('❌ Authentication failed: User account inactive -', validated.username)
      return addCORSHeaders(
        NextResponse.json(
          { error: 'User account is inactive' },
          { status: 403 },
        )
      )
    }

    console.log('🎫 Generating access token...')
    const accessToken = generateAccessToken({
      id: user.id,
      email: user.email,
      role: user.role,
    })

    console.log('🔄 Generating refresh token...')
    const refreshToken = generateRefreshToken({
      id: user.id,
      email: user.email,
      role: user.role,
    })

    console.log('✅ LOGIN SUCCESSFUL for user:', user.username, 'Role:', user.role)

    const response = {
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.first_name,
          lastName: user.last_name,
          role: user.role,
        },
        tokens: {
          accessToken,
          refreshToken,
        },
      },
    }

    return addCORSHeaders(
      NextResponse.json(response, { status: 200 })
    )
  } catch (error) {
    console.error('❌ LOGIN ERROR:', error instanceof Error ? error.message : error)
    console.error('Full error:', error)
    return addCORSHeaders(
      NextResponse.json(
        { error: 'Invalid request' },
        { status: 400 },
      )
    )
  }
}
