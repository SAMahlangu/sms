'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Calendar, User, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'

export default function MaintenanceCompletedPage() {
  const completedRequests = [
    {
      id: 'maint-req-003',
      title: 'Door Lock Issue',
      room: 'N101',
      student: 'John Smith',
      description: 'Room door lock is stuck',
      priority: 'LOW',
      createdDate: '2024-04-28',
      completedDate: '2024-05-08',
      timeToComplete: '10 days',
    },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Completed Tasks</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">View your completed maintenance requests</p>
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Completed</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">127</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">12</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Completion</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">5.2 days</p>
              </div>
              <Zap className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Completed Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        {completedRequests.map((request) => (
          <Card key={request.id} className="border-green-200 dark:border-green-900/50">
            <CardContent className="p-6">
              <div className="grid gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{request.title}</h3>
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
                    <p className="text-gray-600 dark:text-gray-400">Completed On</p>
                    <p className="font-medium text-gray-900 dark:text-white">{request.completedDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Time to Complete</p>
                    <p className="font-medium text-green-600">{request.timeToComplete}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </div>
  )
}
