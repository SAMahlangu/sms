// src/services/auth.ts
import { apiClient } from './api'
import { LoginCredentials, RegisterData, User, AuthTokens } from '@/types'

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await apiClient.post<{ user: User; tokens: AuthTokens }>('/auth/login', credentials)
    if (!response.success) throw new Error(response.error)
    return response.data!
  },

  async register(data: RegisterData): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await apiClient.post<{ user: User; tokens: AuthTokens }>('/auth/register', data)
    if (!response.success) throw new Error(response.error)
    return response.data!
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout')
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.get<User>('/auth/me')
    if (!response.success) throw new Error(response.error)
    return response.data!
  },

  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    const response = await apiClient.post<AuthTokens>('/auth/refresh', {
      refreshToken,
    })
    if (!response.success) throw new Error(response.error)
    return response.data!
  },
}
