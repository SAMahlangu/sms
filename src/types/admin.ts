// src/types/admin.ts
export interface Room {
  id: string
  roomNumber: string
  blockId: string
  floor?: number
  capacity: number
  currentOccupancy: number
  isAvailable: boolean
  amenities?: Record<string, boolean>
  rentPerSemester?: number
  createdAt: Date
}

export interface ResidenceBlock {
  id: string
  name: string
  location?: string
  totalRooms?: number
  genderRestricted?: string
  description?: string
  createdAt: Date
}

export interface AdminDashboard {
  totalStudents: number
  totalRooms: number
  occupiedRooms: number
  availableRooms: number
  pendingMaintenance: number
  pendingApplications: number
  totalRevenue: number
  occupancyRate: number
}

export interface MaintenanceStats {
  totalRequests: number
  openRequests: number
  assignedRequests: number
  completedRequests: number
  averageResolutionTime: number
}

export interface OccupancyData {
  blockId: string
  blockName: string
  totalRooms: number
  occupiedRooms: number
  occupancyRate: number
}
