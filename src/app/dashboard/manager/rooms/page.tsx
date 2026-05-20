'use client'

import { motion } from 'framer-motion'
import { Building2, Users, Zap, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui'

export default function ManagerRoomsPage() {
  const rooms = [
    { id: 'room-001', number: 'N101', block: 'North Hall', floor: 1, capacity: 2, occupancy: 1, status: 'Occupied', rent: 2500 },
    { id: 'room-002', number: 'N102', block: 'North Hall', floor: 1, capacity: 2, occupancy: 0, status: 'Available', rent: 2500 },
    { id: 'room-007', number: 'E101', block: 'East Tower', floor: 1, capacity: 2, occupancy: 1, status: 'Occupied', rent: 3000 },
  ]

  const stats = [
    { label: 'Total Rooms', value: '150', icon: Building2, color: 'bg-blue-100 text-blue-600' },
    { label: 'Occupied', value: '138', icon: Users, color: 'bg-green-100 text-green-600' },
    { label: 'Available', value: '12', icon: Zap, color: 'bg-purple-100 text-purple-600' },
    { label: 'Maintenance', value: '5', icon: AlertCircle, color: 'bg-orange-100 text-orange-600' },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Rooms Management</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage residence room allocations</p>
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

      {/* Rooms Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Room Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-dark-700">
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Room #</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Block</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Floor</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Capacity</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Occupancy</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Rent</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr key={room.id} className="border-b border-gray-100 dark:border-dark-700 hover:bg-gray-50 dark:hover:bg-dark-700/50">
                      <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{room.number}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{room.block}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{room.floor}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{room.capacity}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{room.occupancy}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          room.status === 'Occupied'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                        }`}>
                          {room.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">${room.rent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
