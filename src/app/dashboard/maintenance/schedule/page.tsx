'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'

export default function MaintenanceSchedulePage() {
  const schedule = [
    {
      id: 1,
      date: '2024-05-20',
      time: '09:00 AM',
      task: 'Leaky Faucet - Room N101',
      location: 'North Hall - Floor 1',
      student: 'John Smith',
      priority: 'NORMAL',
    },
    {
      id: 2,
      date: '2024-05-19',
      time: '10:00 AM',
      task: 'AC Not Working - Room E101',
      location: 'East Tower - Floor 1',
      student: 'Jane Doe',
      priority: 'URGENT',
    },
    {
      id: 3,
      date: '2024-05-21',
      time: '02:00 PM',
      task: 'General Maintenance - Room S101',
      location: 'South Hall - Floor 1',
      student: 'TBD',
      priority: 'LOW',
    },
  ]

  const getPriorityBgColor = (priority: string) => {
    if (priority === 'URGENT') return 'bg-red-100 dark:bg-red-900/30'
    if (priority === 'NORMAL') return 'bg-yellow-100 dark:bg-yellow-900/30'
    return 'bg-green-100 dark:bg-green-900/30'
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Schedule</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">View your maintenance schedule</p>
      </motion.div>

      {/* Calendar View */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {schedule.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-lg border-l-4 ${getPriorityBgColor(item.priority)} border-${item.priority === 'URGENT' ? 'red' : item.priority === 'NORMAL' ? 'yellow' : 'green'}-500`}
                >
                  <div className="grid gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.task}</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Calendar className="h-4 w-4" />
                        {item.date}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Clock className="h-4 w-4" />
                        {item.time}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <MapPin className="h-4 w-4" />
                        {item.location}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <User className="h-4 w-4" />
                        {item.student}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
