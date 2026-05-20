// src/lib/supabase-auth.ts
import { supabase, supabaseAdmin } from './supabase'
import { generateAccessToken, generateRefreshToken } from './auth'
import bcrypt from 'bcryptjs'
import db from './db'

/**
 * Register a new user with Supabase Auth + PostgreSQL
 */
export async function registerUserWithSupabase(
  email: string,
  password: string,
  userData: {
    username: string
    firstName: string
    lastName: string
    role?: 'STUDENT' | 'ADMIN' | 'RESIDENCE_MANAGER' | 'MAINTENANCE_STAFF'
  }
) {
  try {
    // Create Supabase Auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: userData.username,
          firstName: userData.firstName,
          lastName: userData.lastName,
        },
      },
    })

    if (authError) {
      throw new Error(`Auth error: ${authError.message}`)
    }

    if (!authData.user) {
      throw new Error('User creation failed')
    }

    // Hash password for database storage
    const passwordHash = await bcrypt.hash(password, 10)

    // Create user record in PostgreSQL
    const user = await db.insert('users', {
      id: authData.user.id,
      email,
      username: userData.username,
      password_hash: passwordHash,
      first_name: userData.firstName,
      last_name: userData.lastName,
      role: userData.role || 'STUDENT',
      is_active: true,
    })

    // Generate JWT tokens
    const accessToken = generateAccessToken(user)
    const refreshToken = generateRefreshToken(user)

    return {
      user,
      tokens: {
        accessToken,
        refreshToken,
      },
      supabaseUser: authData.user,
    }
  } catch (error) {
    throw new Error(`Registration failed: ${(error as Error).message}`)
  }
}

/**
 * Login user with Supabase Auth
 */
export async function loginUserWithSupabase(
  email: string,
  password: string
) {
  try {
    // Authenticate with Supabase
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      throw new Error(`Auth error: ${authError.message}`)
    }

    if (!authData.user) {
      throw new Error('Login failed')
    }

    // Get user from database
    const user = await db.findUnique('users', authData.user.id)

    if (!user) {
      throw new Error('User not found in database')
    }

    // Generate JWT tokens
    const accessToken = generateAccessToken(user)
    const refreshToken = generateRefreshToken(user)

    return {
      user,
      tokens: {
        accessToken,
        refreshToken,
      },
      supabaseUser: authData.user,
    }
  } catch (error) {
    throw new Error(`Login failed: ${(error as Error).message}`)
  }
}

/**
 * Logout user from Supabase
 */
export async function logoutUserFromSupabase() {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) {
      throw error
    }
    return { success: true }
  } catch (error) {
    throw new Error(`Logout failed: ${(error as Error).message}`)
  }
}

/**
 * Get current Supabase session
 */
export async function getSupabaseSession() {
  try {
    const { data, error } = await supabase.auth.getSession()
    if (error) {
      throw error
    }
    return data.session
  } catch (error) {
    console.error('Session error:', error)
    return null
  }
}

/**
 * Update user password via Supabase
 */
export async function updatePasswordInSupabase(
  userId: string,
  newPassword: string
) {
  try {
    const admin = supabaseAdmin()
    
    const { error } = await admin.auth.admin.updateUserById(userId, {
      password: newPassword,
    })

    if (error) {
      throw error
    }

    // Also update password hash in database
    const passwordHash = await bcrypt.hash(newPassword, 10)
    
    await db.update('users', userId, { passwordHash })

    return { success: true }
  } catch (error) {
    throw new Error(`Password update failed: ${(error as Error).message}`)
  }
}

/**
 * Verify Supabase JWT token and get user
 */
export async function verifySupabaseToken(token: string) {
  try {
    const admin = supabaseAdmin()
    
    const { data, error } = await admin.auth.getUser(token)

    if (error || !data.user) {
      return null
    }

    return data.user
  } catch (error) {
    console.error('Token verification error:', error)
    return null
  }
}
