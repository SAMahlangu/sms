// src/app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import { generateAccessToken, generateRefreshToken } from '@/lib/auth'
import { studentRegisterSchema } from '@/lib/validation'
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
    const body = await request.json()
    const validated = studentRegisterSchema.parse(body)

    // Check if user exists
    const existingUser = await db.findByField('users', 'username', validated.username)
    
    if (existingUser) {
      return addCORSHeaders(
        NextResponse.json(
          { error: 'Username or email already exists' },
          { status: 409 },
        )
      )
    }

    const existingEmail = await db.findByField('users', 'email', validated.email)
    if (existingEmail) {
      return addCORSHeaders(
        NextResponse.json(
          { error: 'Email already registered' },
          { status: 409 },
        )
      )
    }

    // Hash password
    const passwordHash = await bcrypt.hash(validated.password, 10)

    // Create user
    const user = await db.insert('users', {
      username: validated.username,
      email: validated.email,
      password_hash: passwordHash,
      first_name: validated.firstName,
      last_name: validated.lastName,
      phone: validated.phone || null,
      role: 'STUDENT',
      is_active: true,
    })

    // Create student profile
    await db.insert('students', {
      user_id: user.id,
      student_id: validated.studentId,
      department: validated.department || 'Undeclared',
      year_of_study: validated.yearOfStudy || 1,
    })

    const accessToken = generateAccessToken({
      id: user.id,
      email: user.email,
      role: user.role,
    })

    const refreshToken = generateRefreshToken({
      id: user.id,
      email: user.email,
      role: user.role,
    })

    return addCORSHeaders(
      NextResponse.json(
        {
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
        },
        { status: 201 },
      )
    )
  } catch (error) {
    return addCORSHeaders(
      NextResponse.json(
        { error: 'Failed to create account' },
        { status: 400 },
      )
    )
  }
}
