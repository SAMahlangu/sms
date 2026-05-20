// src/hooks/useAuth.ts
'use client'

import { useEffect, useState } from 'react'
import { User } from '@/types'
import { getSession, clearSession, isTokenValid } from '@/lib/session'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAuthed, setIsAuthed] = useState(false)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const accessToken = localStorage.getItem('accessToken')
        
        // If no token or token is invalid, user is not authenticated
        if (!isTokenValid(accessToken)) {
          clearSession()
          setIsLoading(false)
          setIsAuthed(false)
          return
        }

        const response = await fetch('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })

        if (!response.ok) {
          // Try to refresh token if 401
          if (response.status === 401) {
            const refreshToken = localStorage.getItem('refreshToken')
            if (refreshToken) {
              // Attempt refresh token logic here
              console.log('Token expired, refresh token available')
            }
            clearSession()
          }
          throw new Error('Failed to fetch user')
        }

        const data = await response.json()
        setUser(data.data)
        setIsAuthed(true)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
        setIsAuthed(false)
      } finally {
        setIsLoading(false)
      }
    }

    fetchUser()
  }, [])

  const logout = async () => {
    try {
      // Call logout API to clear server-side session
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })
    } catch (err) {
      console.error('Logout API error:', err)
    } finally {
      // Always clear client-side session
      clearSession()
      setUser(null)
      setIsAuthed(false)
    }
  }

  return { user, isLoading, error, isAuthed, logout }
}
