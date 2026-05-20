import React from 'react'
import { ReactNode } from 'react'

interface DashboardLayoutProps {
  children: ReactNode
  title: string
  subtitle?: string
  role: 'student' | 'manager' | 'maintenance' | 'admin'
}

const roleColors = {
  student: 'border-l-blue-500',
  manager: 'border-l-purple-500',
  maintenance: 'border-l-orange-500',
  admin: 'border-l-gray-800',
}

const roleBgAccent = {
  student: 'bg-blue-50',
  manager: 'bg-purple-50',
  maintenance: 'bg-orange-50',
  admin: 'bg-gray-50',
}

export default function DashboardLayout({
  children,
  title,
  subtitle,
  role,
}: DashboardLayoutProps) {

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 m-0 p-0 overflow-hidden">
      {/* Header - Fixed to top, no margins */}
      <div className={`border-l-4 ${roleColors[role]} ${roleBgAccent[role]} px-4 sm:px-8 py-4 sm:py-6 flex-shrink-0 m-0`}>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="text-gray-600 mt-1 text-sm sm:text-base">{subtitle}</p>}
      </div>

      {/* Main content - Scrollable, fills remaining space */}
      <div className="flex-1 w-full overflow-y-auto m-0 p-0 overflow-x-hidden">
        <div className="p-4 sm:p-8 w-full">
          {children}
        </div>
      </div>
    </div>
  )
}
