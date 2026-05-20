import React from 'react'
import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  role?: 'student' | 'manager' | 'maintenance' | 'admin'
}

const roleColors = {
  student: 'bg-blue-100 text-blue-700',
  manager: 'bg-purple-100 text-purple-700',
  maintenance: 'bg-orange-100 text-orange-700',
  admin: 'bg-gray-100 text-gray-700',
}

const changeColors = {
  positive: 'text-green-600',
  negative: 'text-red-600',
  neutral: 'text-gray-600',
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  change,
  changeType = 'neutral',
  role = 'student',
}: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-3 sm:p-6 border border-gray-200 hover:shadow-md transition-shadow w-full">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm text-gray-600 font-medium truncate">{label}</p>
          <p className="text-xl sm:text-3xl font-bold text-gray-900 mt-1 sm:mt-2">{value}</p>
          {change && (
            <p className={`text-xs sm:text-sm font-semibold mt-1 sm:mt-2 ${changeColors[changeType]} truncate`}>
              {change}
            </p>
          )}
        </div>
        <div className={`p-2 sm:p-3 rounded-lg flex-shrink-0 ${roleColors[role]}`}>
          <Icon size={18} className="sm:w-6 sm:h-6" />
        </div>
      </div>
    </div>
  )
}
