'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  Users,
  Home,
  ClipboardList,
  Settings,
  LogOut,
  Menu,
  X,
  Zap,
  MessageCircle,
  CreditCard,
  AlertCircle,
} from 'lucide-react'
import { useState } from 'react'

export type UserRole = 'student' | 'manager' | 'maintenance' | 'admin'

interface DashboardSidebarProps {
  role: UserRole
  userName?: string
}

const sidebarConfig = {
  student: {
    color: 'bg-blue-600',
    icon: Home,
    items: [
      { label: 'Overview', href: '/dashboard/student', icon: Home },
      { label: 'My Room', href: '/dashboard/student/room', icon: Home },
      { label: 'Maintenance', href: '/dashboard/student/maintenance', icon: AlertCircle },
      { label: 'Payments', href: '/dashboard/student/payments', icon: CreditCard },
      { label: 'Announcements', href: '/dashboard/student/announcements', icon: MessageCircle },
    ],
  },
  manager: {
    color: 'bg-purple-600',
    icon: BarChart3,
    items: [
      { label: 'Overview', href: '/dashboard/manager', icon: BarChart3 },
      { label: 'Rooms', href: '/dashboard/manager/rooms', icon: Home },
      { label: 'Maintenance', href: '/dashboard/manager/maintenance', icon: ClipboardList },
      { label: 'Students', href: '/dashboard/manager/students', icon: Users },
      { label: 'Announcements', href: '/dashboard/manager/announcements', icon: MessageCircle },
    ],
  },
  maintenance: {
    color: 'bg-orange-600',
    icon: Zap,
    items: [
      { label: 'My Tasks', href: '/dashboard/maintenance', icon: ClipboardList },
      { label: 'In Progress', href: '/dashboard/maintenance/in-progress', icon: AlertCircle },
      { label: 'Completed', href: '/dashboard/maintenance/completed', icon: BarChart3 },
      { label: 'Schedule', href: '/dashboard/maintenance/schedule', icon: Home },
    ],
  },
  admin: {
    color: 'bg-gray-800',
    icon: Settings,
    items: [
      { label: 'Dashboard', href: '/dashboard/admin', icon: BarChart3 },
      { label: 'Users', href: '/dashboard/admin/users', icon: Users },
      { label: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
      { label: 'System', href: '/dashboard/admin/system', icon: Settings },
      { label: 'Security', href: '/dashboard/admin/security', icon: AlertCircle },
    ],
  },
}

export default function DashboardSidebar({ role, userName = 'User' }: DashboardSidebarProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const config = sidebarConfig[role]

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/')
  }

  const SidebarContent = () => (
    <div className={`h-full ${config.color} text-white flex flex-col`}>
      {/* Logo/Header */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center gap-3">
          <config.icon size={28} />
          <div>
            <h1 className="text-xl font-bold">ResidenceHub</h1>
            <p className="text-xs opacity-75 capitalize">{role} Dashboard</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-6 py-4 border-b border-white/20">
        <p className="text-sm opacity-75">Welcome,</p>
        <p className="font-semibold truncate">{userName}</p>
      </div>

      {/* Spacer - Navigation moved to main content */}
      <div className="flex-1"></div>

      {/* Footer */}
      <div className="border-t border-white/20 p-4 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 transition-colors text-left">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 transition-colors text-left">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar - fixed, exactly 256px */}
      <div className="hidden md:fixed md:block md:left-0 md:top-0 md:h-screen md:w-64 md:z-40">
        <SidebarContent />
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile sidebar overlay - only on mobile */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-black/50" onClick={() => setIsOpen(false)} />
      )}

      {/* Mobile sidebar - only visible on mobile */}
      {isOpen && (
        <aside className="md:hidden fixed left-0 top-0 h-screen w-64 z-40">
          <SidebarContent />
        </aside>
      )}
    </>
  )
}
