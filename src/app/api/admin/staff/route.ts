import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'

// Mock authentication check - replace with actual auth verification
async function checkAdminAuth() {
  const headersList = await headers()
  const authHeader = headersList.get('authorization')
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { isAdmin: false }
  }
  
  // In production, verify the JWT token and check if user is ADMIN
  return { isAdmin: true }
}

export async function GET(_request: NextRequest) {
  try {
    const { isAdmin } = await checkAdminAuth()
    
    if (!isAdmin) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      )
    }

    // TODO: Fetch staff from Supabase
    // This is a placeholder - implement actual Supabase query
    const staff: any[] = [
      // Sample data structure:
      // {
      //   id: '...',
      //   username: 'jsmith',
      //   email: 'jsmith@university.edu',
      //   first_name: 'John',
      //   last_name: 'Smith',
      //   role: 'RESIDENCE_MANAGER'
      // }
    ]

    return NextResponse.json({
      success: true,
      data: staff,
    })
  } catch (error) {
    console.error('Error fetching staff:', error)
    return NextResponse.json(
      { error: 'Failed to fetch staff' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { isAdmin } = await checkAdminAuth()
    
    if (!isAdmin) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const {
      firstName,
      lastName,
      email,
      username,
      password,
      role,
    } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !username || !password || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate role
    const validRoles = ['ADMIN', 'RESIDENCE_MANAGER', 'MAINTENANCE_STAFF']
    if (!validRoles.includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role' },
        { status: 400 }
      )
    }

    // TODO: Create staff account in Supabase
    // 1. Create auth user in Supabase Auth
    // 2. Create user record in database with specified role
    // 3. Return success response

    return NextResponse.json(
      {
        success: true,
        message: 'Staff account created successfully',
        data: {
          id: 'generated-id',
          email,
          username,
          role,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating staff:', error)
    return NextResponse.json(
      { error: 'Failed to create staff account' },
      { status: 500 }
    )
  }
}
