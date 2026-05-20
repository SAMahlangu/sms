// src/types/auth.ts
export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN',
  RESIDENCE_MANAGER = 'RESIDENCE_MANAGER',
  MAINTENANCE_STAFF = 'MAINTENANCE_STAFF',
}

export interface User {
  id: string
  username: string
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  avatar?: string
  role: UserRole
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface RegisterData {
  username: string
  email: string
  password: string
  firstName?: string
  lastName?: string
  phone?: string
}

export interface StudentRegisterData extends RegisterData {
  studentId: string
  department?: string
  yearOfStudy?: number
  gender?: string
}
