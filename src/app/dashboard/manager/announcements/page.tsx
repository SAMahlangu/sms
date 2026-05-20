'use client'

import { motion } from 'framer-motion'
import { Bell, Plus, Edit2, Trash2, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui'

export default function ManagerAnnouncementsPage() {
  const announcements = [
    {
      id: 'announce-001',
      title: 'Water Maintenance - North Hall',
      message: 'Water will be shut off in North Hall on Saturday from 9am-12pm for maintenance',
      block: 'North Hall',
      audience: 'Block Specific',
      createdDate: '2024-05-15',
      createdBy: 'Robert Johnson',
    },
    {
      id: 'announce-003',
      title: 'Laundry Room Closed',
      message: 'The laundry room in South Hall will be closed for renovation until next week',
      block: 'South Hall',
      audience: 'Students',
      createdDate: '2024-05-17',
      createdBy: 'Robert Johnson',
    },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Announcements</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Create and manage announcements</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Announcement
        </Button>
      </motion.div>

      {/* Announcements List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="space-y-4"
      >
        {announcements.map((announcement) => (
          <Card key={announcement.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Bell className="h-5 w-5 text-primary-600" />
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{announcement.title}</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">{announcement.message}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span>Block: {announcement.block}</span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {announcement.audience}
                    </span>
                    <span>Posted: {announcement.createdDate}</span>
                    <span>By: {announcement.createdBy}</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button size="sm" variant="outline" className="flex items-center gap-2">
                    <Edit2 className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" className="flex items-center gap-2 text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </div>
  )
}
