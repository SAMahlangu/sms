// src/components/shared/sidebar.tsx
'use client'

import Link from 'next/link'
import { Home, Users, Building2, Wrench, Settings, LogOut, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks'

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
}

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href?: string
  onClick?: () => void
}

export default function Sidebar({ open, setOpen }: SidebarProps) {
  const router = useRouter()
  const { user } = useAuth()

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    router.push('/auth/login')
  }

  const handleNavigation = () => {
    // Only close sidebar on mobile, keep it open on desktop
    if (window.innerWidth < 1024) {
      setOpen(false)
    }
  }

  const handleHomeClick = () => {
    if (user?.role === 'STUDENT') router.push('/dashboard/student')
    else if (user?.role === 'ADMIN') router.push('/dashboard/admin')
    else if (user?.role === 'RESIDENCE_MANAGER') router.push('/dashboard/manager')
    else if (user?.role === 'MAINTENANCE_STAFF') router.push('/dashboard/maintenance')
    else router.push('/')
    handleNavigation()
  }

  const getMenuItems = (): MenuItem[] => {
    const baseItems: MenuItem[] = [
      { icon: Home, label: 'Home', onClick: handleHomeClick },
    ]

    const roleMenus: Record<string, MenuItem[]> = {
      STUDENT: [
        { icon: Building2, label: 'My Room', href: '/dashboard/student/room' },
        { icon: Wrench, label: 'Maintenance', href: '/dashboard/student/maintenance' },
        { icon: Settings, label: 'Settings', href: '/dashboard/student/settings' },
      ],
      ADMIN: [
        { icon: Users, label: 'Users', href: '/dashboard/admin/users' },
        { icon: Building2, label: 'Analytics', href: '/dashboard/admin/analytics' },
        { icon: Wrench, label: 'System', href: '/dashboard/admin/system' },
        { icon: Settings, label: 'Security', href: '/dashboard/admin/security' },
      ],
      RESIDENCE_MANAGER: [
        { icon: Users, label: 'Students', href: '/dashboard/manager/students' },
        { icon: Building2, label: 'Rooms', href: '/dashboard/manager/rooms' },
        { icon: Wrench, label: 'Maintenance', href: '/dashboard/manager/maintenance' },
        { icon: Settings, label: 'Announcements', href: '/dashboard/manager/announcements' },
      ],
      MAINTENANCE_STAFF: [
        { icon: Wrench, label: 'In Progress', href: '/dashboard/maintenance/in-progress' },
        { icon: Building2, label: 'Completed', href: '/dashboard/maintenance/completed' },
        { icon: Settings, label: 'Schedule', href: '/dashboard/maintenance/schedule' },
      ],
    }

    const roleItems = user?.role ? roleMenus[user.role] || [] : []
    return [...baseItems, ...roleItems]
  }

  const menuItems = getMenuItems()

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-72 bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-dark-700 overflow-y-auto lg:static lg:top-0 lg:h-screen lg:translate-x-0 lg:z-30"
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="h-6 w-6 text-primary-600" />
            <span className="font-display font-bold hidden sm:inline">SmartResidence</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="px-4 py-6 space-y-2">
          {menuItems.map((item, index) => (
            <div key={index}>
              {item.href ? (
                <Link
                  href={item.href}
                  onClick={handleNavigation}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              ) : (
                <button
                  onClick={() => {
                    item.onClick?.()
                    handleNavigation()
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              )}
            </div>
          ))}
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>
    </>
  )
}
