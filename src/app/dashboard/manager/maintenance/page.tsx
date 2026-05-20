'use client'

import { motion } from 'framer-motion'
import { Wrench, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui'

export default function ManagerMaintenancePage() {
  const requests = [
    {
      id: 'maint-req-001',
      title: 'Leaky Faucet',
      room: 'N101',
      student: 'John Smith',
      priority: 'NORMAL',
      status: 'ASSIGNED',
      createdDate: '2024-05-13',
      assignedTo: 'Carlos Rodriguez',
    },
    {
      id: 'maint-req-002',
      title: 'AC Not Working',
      room: 'E101',
      student: 'Jane Doe',
      priority: 'URGENT',
      status: 'OPEN',
      createdDate: '2024-05-16',
      assignedTo: null,
    },
  ]

  const stats = [
    { label: 'Total Requests', value: '150', icon: Wrench, color: 'bg-blue-100 text-blue-600' },
    { label: 'Open', value: '15', icon: AlertCircle, color: 'bg-red-100 text-red-600' },
    { label: 'In Progress', value: '8', icon: Clock, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Completed', value: '127', icon: CheckCircle, color: 'bg-green-100 text-green-600' },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Maintenance Management</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Track and manage maintenance requests</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Requests Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {requests.map((request) => (
                <div key={request.id} className="p-4 border border-gray-200 dark:border-dark-700 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-700/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{request.title}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          request.status === 'OPEN'
                            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                            : request.status === 'ASSIGNED'
                            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                            : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                        }`}>
                          {request.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                        <span>Room: {request.room}</span>
                        <span>Student: {request.student}</span>
                        <span>Created: {request.createdDate}</span>
                        <span>Priority: {request.priority}</span>
                      </div>
                      {request.assignedTo && <p className="text-xs text-gray-500">Assigned to: {request.assignedTo}</p>}
                    </div>
                    <Button size="sm" variant="outline">View Details</Button>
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
