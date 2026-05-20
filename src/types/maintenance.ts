// src/types/maintenance.ts
export interface MaintenanceStaffProfile {
  id: string
  userId: string
  specialization?: string
  phone?: string
  isAvailable: boolean
  user: {
    firstName?: string
    lastName?: string
    email: string
  }
}

export interface AssignedRequest {
  id: string
  title: string
  description: string
  category?: string
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
  status: 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED'
  studentName: string
  roomNumber: string
  createdAt: Date
}
