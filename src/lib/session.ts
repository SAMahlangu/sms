// src/lib/session.ts
import { jwtDecode } from 'jwt-decode'

export interface SessionUser {
  id: string
  email: string
  role: string
}

interface JWTPayload {
  id: string
  email: string
  role: string
  iat?: number
  exp?: number
}

/**
 * Check if a token is valid and not expired
 */
export function isTokenValid(token: string | null): boolean {
  if (!token) return false
  try {
    const decoded = jwtDecode<JWTPayload>(token)
    if (!decoded.exp) return false
    return decoded.exp * 1000 > Date.now()
  } catch {
    return false
  }
}

/**
 * Get the current session from localStorage
 */
export function getSession(): SessionUser | null {
  if (typeof window === 'undefined') return null

  const accessToken = localStorage.getItem('accessToken')
  if (!isTokenValid(accessToken)) {
    clearSession()
    return null
  }

  try {
    const decoded = jwtDecode<JWTPayload>(accessToken!)
    return {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    }
  } catch {
    clearSession()
    return null
  }
}

/**
 * Set session with tokens
 */
export function setSession(accessToken: string, refreshToken?: string): void {
  if (typeof window === 'undefined') return

  localStorage.setItem('accessToken', accessToken)
  if (refreshToken) {
    localStorage.setItem('refreshToken', refreshToken)
  }
}

/**
 * Clear the session
 */
export function clearSession(): void {
  if (typeof window === 'undefined') return

  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  const accessToken = localStorage.getItem('accessToken')
  return isTokenValid(accessToken)
}

/**
 * Get remaining session time in milliseconds
 */
export function getSessionTimeRemaining(): number {
  if (typeof window === 'undefined') return 0

  const accessToken = localStorage.getItem('accessToken')
  if (!accessToken) return 0

  try {
    const decoded = jwtDecode<JWTPayload>(accessToken)
    if (!decoded.exp) return 0
    const remaining = decoded.exp * 1000 - Date.now()
    return Math.max(0, remaining)
  } catch {
    return 0
  }
}
