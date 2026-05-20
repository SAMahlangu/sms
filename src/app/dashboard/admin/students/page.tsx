'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, Input } from '@/components/ui'
import { Search } from 'lucide-react'

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Fetch students
  const fetchStudents = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/admin/students')
      if (!response.ok) throw new Error('Failed to fetch students')
      const data = await response.json()
      setStudents(data.data || [])
    } catch (err) {
      console.error('Error fetching students:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const filteredStudents = students.filter(student =>
    student.user?.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.user?.last_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.student_id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.user?.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Student List</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">View all registered students</p>
        </div>
      </motion.div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search students by name, ID, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Students List */}
      <div className="grid gap-4">
        {isLoading && !students.length ? (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="animate-spin mb-4">
                <div className="h-12 w-12 rounded-full border-4 border-gray-200 border-t-primary-600 dark:border-dark-700 dark:border-t-primary-500 mx-auto" />
              </div>
              <p className="text-gray-600 dark:text-gray-400">Loading students...</p>
            </CardContent>
          </Card>
        ) : filteredStudents.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                {students.length === 0 ? 'No students registered yet.' : 'No students match your search.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredStudents.map((student, index) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card>
                <CardContent className="py-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</p>
                      <p className="text-base font-semibold text-gray-900 dark:text-white">
                        {student.user?.first_name} {student.user?.last_name}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Student ID</p>
                      <p className="text-base text-gray-900 dark:text-white">{student.student_id}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
                      <p className="text-base text-gray-900 dark:text-white">{student.user?.email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Department</p>
                      <p className="text-base text-gray-900 dark:text-white">{student.department || '-'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
