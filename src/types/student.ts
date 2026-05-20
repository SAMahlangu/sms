// src/types/student.ts
export interface Student {
  id: string
  userId: string
  studentId: string
  department?: string
  yearOfStudy?: number
  gender?: string
  emergencyContact?: string
  emergencyPhone?: string
  roomId?: string
  createdAt: Date
  updatedAt: Date
}

export interface StudentProfile extends Student {
  user: {
    firstName?: string
    lastName?: string
    email: string
    phone?: string
  }
  room?: {
    id: string
    roomNumber: string
    block: string
    floor?: number
    capacity: number
    currentOccupancy: number
  }
}

export interface Accommodation {
  id: string
  studentId: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ALLOCATED'
  preferredRoomType?: string
  allocatedRoomId?: string
  applicationDate: Date
  allocatedDate?: Date
}

export interface MaintenanceRequest {
  id: string
  studentId: string
  roomId?: string
  title: string
  description: string
  category?: string
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
  status: 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED'
  assignedToId?: string
  imageUrl?: string
  createdAt: Date
  completedAt?: Date
}

export interface Payment {
  id: string
  studentId: string
  amount: number
  semester?: string
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
  paymentMethod?: string
  referenceNumber: string
  createdAt: Date
  completedAt?: Date
}

export interface Complaint {
  id: string
  studentId: string
  title: string
  description: string
  status: 'open' | 'in_review' | 'resolved' | 'closed'
  priority: 'low' | 'normal' | 'high'
  createdAt: Date
}
