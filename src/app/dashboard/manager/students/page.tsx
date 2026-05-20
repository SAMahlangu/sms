'use client'

import { motion } from 'framer-motion'
import { Users, Search, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui'

export default function ManagerStudentsPage() {
  const students = [
    {
      id: 'student-001',
      name: 'John Smith',
      email: 'john@university.edu',
      studentId: 'STU001',
      department: 'Computer Science',
      year: 2,
      roomAssigned: 'N101',
      paymentStatus: 'Completed',
    },
    {
      id: 'student-002',
      name: 'Jane Doe',
      email: 'jane@university.edu',
      studentId: 'STU002',
      department: 'Engineering',
      year: 3,
      roomAssigned: 'E101',
      paymentStatus: 'Pending',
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Students Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage student accommodations and information</p>
        </div>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex gap-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search students..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-dark-700 bg-white dark:bg-dark-800"
          />
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </motion.div>

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>All Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-dark-700">
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Student ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Department</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Year</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Room</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Payment</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-b border-gray-100 dark:border-dark-700 hover:bg-gray-50 dark:hover:bg-dark-700/50">
                      <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{student.name}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{student.studentId}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{student.department}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{student.year}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{student.roomAssigned}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          student.paymentStatus === 'Completed'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                        }`}>
                          {student.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="outline">View</Button>
                      </td>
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
