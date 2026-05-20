// src/lib/validation.ts
import { z } from 'zod'

// Auth Schemas
export const loginSchema = z.object({
  username: z.string().min(3).max(80),
  password: z.string().min(8),
})

export const registerSchema = z.object({
  username: z.string().min(3).max(80),
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
})

export const studentRegisterSchema = registerSchema.extend({
  studentId: z.string(),
  department: z.string().optional(),
  yearOfStudy: z.number().min(1).max(4).optional(),
  gender: z.string().optional(),
})

// Maintenance Request Schema
export const maintenanceRequestSchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().min(10),
  category: z.string().optional(),
  priority: z.enum(['LOW', 'NORMAL', 'HIGH', 'URGENT']).default('NORMAL'),
  imageUrl: z.string().url().optional(),
})

// Room Management Schema
export const roomSchema = z.object({
  roomNumber: z.string(),
  blockId: z.string(),
  floor: z.number().optional(),
  capacity: z.number().min(1),
  amenities: z.record(z.boolean()).optional(),
  rentPerSemester: z.number().optional(),
})

// Announcement Schema
export const announcementSchema = z.object({
  title: z.string().min(5).max(200),
  message: z.string().optional(),
  targetAudience: z.enum(['all', 'students', 'staff', 'block_specific']).default('all'),
  blockId: z.string().optional(),
})

// Pagination Schema
export const paginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  order: z.enum(['asc', 'desc']).default('asc'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type StudentRegisterInput = z.infer<typeof studentRegisterSchema>
export type MaintenanceRequestInput = z.infer<typeof maintenanceRequestSchema>
export type RoomInput = z.infer<typeof roomSchema>
export type AnnouncementInput = z.infer<typeof announcementSchema>
