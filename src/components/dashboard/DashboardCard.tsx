import React from 'react'
import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface DashboardCardProps {
  title: string
  icon?: LucideIcon
  children: ReactNode
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

export default function DashboardCard({
  title,
  icon: Icon,
  children,
  action,
  className = '',
}: DashboardCardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden w-full ${className}`}>
      {/* Header */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 bg-gray-50">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {Icon && <Icon size={18} className="text-gray-700 flex-shrink-0 sm:w-5 sm:h-5" />}
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{title}</h3>
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-xs sm:text-sm whitespace-nowrap w-full sm:w-auto"
          >
            {action.label}
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6 w-full overflow-hidden">{children}</div>
    </div>
  )
}
