// src/types/common.ts
export interface Notification {
  id: string
  userId: string
  title: string
  message?: string
  type: 'ANNOUNCEMENT' | 'MAINTENANCE' | 'PAYMENT' | 'APPLICATION' | 'SYSTEM'
  isRead: boolean
  createdAt: Date
}

export interface Announcement {
  id: string
  title: string
  message?: string
  targetAudience: string
  blockId?: string
  createdAt: Date
  createdBy: {
    firstName?: string
    lastName?: string
  }
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  sortBy?: string
  order?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  pages: number
}
