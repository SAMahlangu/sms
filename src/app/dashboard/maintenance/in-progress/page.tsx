'use client'

import { motion } from 'framer-motion'
import { Wrench, Clock, CheckCircle, AlertCircle, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui'

export default function MaintenanceInProgressPage() {
  const inProgressRequests = [
    {
      id: 'maint-req-001',
      title: 'Leaky Faucet',
      room: 'N101',
      student: 'John Smith',
      description: 'Bathroom sink is dripping water constantly',
      priority: 'NORMAL',
      status: 'ASSIGNED',
      createdDate: '2024-05-13',
      estimatedCompletion: '2024-05-20',
    },
    {
      id: 'maint-req-002',
      title: 'AC Not Working',
      room: 'E101',
      student: 'Jane Doe',
      description: 'Air conditioning unit is making noise and not cooling',
      priority: 'URGENT',
      status: 'IN_PROGRESS',
      createdDate: '2024-05-16',
      estimatedCompletion: '2024-05-19',
    },
  ]

  const getPriorityColor = (priority: string) => {
    if (priority === 'URGENT') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
    if (priority === 'NORMAL') return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
    return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">In Progress Tasks</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your current maintenance assignments</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4 md:grid-cols-3"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Assigned Tasks</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">5</p>
              </div>
              <Wrench className="h-8 w-8 text-primary-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">2</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Urgent Issues</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">1</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* In Progress Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        {inProgressRequests.map((request) => (
          <Card key={request.id}>
            <CardContent className="p-6">
              <div className="grid gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{request.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(request.priority)}`}>
                        {request.priority}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">{request.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Room</p>
                    <p className="font-medium text-gray-900 dark:text-white">{request.room}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Student</p>
                    <p className="font-medium text-gray-900 dark:text-white">{request.student}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Created</p>
                    <p className="font-medium text-gray-900 dark:text-white">{request.createdDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Est. Completion</p>
                    <p className="font-medium text-gray-900 dark:text-white">{request.estimatedCompletion}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm">Update Status</Button>
                  <Button size="sm" variant="outline">Add Notes</Button>
                  <Button size="sm" variant="outline" className="ml-auto">Mark Complete</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </div>
  )
}
