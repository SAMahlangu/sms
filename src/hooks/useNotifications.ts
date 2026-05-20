// src/hooks/useNotifications.ts
'use client'

import { useEffect, useState } from 'react'
import { Notification } from '@/types'

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch('/api/students/notifications', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        })

        if (!response.ok) throw new Error('Failed to fetch notifications')

        const data = await response.json()
        setNotifications(data.data || [])
        setUnreadCount(data.data?.filter((n: Notification) => !n.isRead).length || 0)
      } catch (err) {
        console.error('Error fetching notifications:', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNotifications()
    const interval = setInterval(fetchNotifications, 5000)
    return () => clearInterval(interval)
  }, [])

  return { notifications, unreadCount, isLoading }
}
