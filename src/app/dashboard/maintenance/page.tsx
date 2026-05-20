'use client'

import React from 'react'
import { AlertCircle, Clock, CheckCircle, MapPin, User, Phone, Wrench } from 'lucide-react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import StatCard from '@/components/dashboard/StatCard'
import DashboardCard from '@/components/dashboard/DashboardCard'
import AIAssistant from '@/components/dashboard/AIAssistant'

export default function MaintenanceDashboard() {
  const router = useRouter()

  return (
    <>
      <div className="w-full overflow-hidden">
        <DashboardLayout
          title="My Tasks 🔧"
          subtitle="Stay focused on assigned work"
          role="maintenance"
        >
        {/* Top Stats */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-6 sm:mb-8 overflow-hidden">
          <StatCard
            icon={AlertCircle}
            label="Assigned Tasks"
            value="5"
            changeType="neutral"
            change="2 urgent"
            role="maintenance"
          />
          <StatCard
            icon={Clock}
            label="In Progress"
            value="2"
            changeType="neutral"
            change="Working now"
            role="maintenance"
          />
          <StatCard
            icon={CheckCircle}
            label="Completed Today"
            value="3"
            changeType="positive"
            change="Well done!"
            role="maintenance"
          />
          <StatCard
            icon={Wrench}
            label="This Month Total"
            value="23"
            changeType="positive"
            change="Tasks completed"
            role="maintenance"
          />
        </div>

        {/* Priority Tasks */}
        <DashboardCard
            title="🔴 Urgent Tasks (Do First!)"
            icon={AlertCircle}
            action={{ label: 'Mark Complete', onClick: () => { alert('Task marked as complete! Updated in system.'); } }}
          >
            <div className="space-y-2 sm:space-y-3">
              {[
                {
                  room: '201-A',
                  issue: 'WiFi Router Not Working',
                  resident: 'Ahmed Ali',
                  phone: '+20 100 123 4567',
                  reported: '2 hours ago',
                },
                {
                  room: '105-B',
                  issue: 'Water Leakage from Ceiling',
                  resident: 'Fatima Mohamed',
                  phone: '+20 100 234 5678',
                  reported: '4 hours ago',
                },
              ].map((task, idx) => (
                <div key={idx} className="border-l-4 border-red-500 pl-3 sm:pl-4 py-2 sm:py-3 bg-red-50 rounded">
                  <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-gray-900 text-sm sm:text-base">Room {task.room}</p>
                      <p className="text-xs sm:text-sm text-gray-700 font-semibold mt-1 break-words">{task.issue}</p>
                    </div>
                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full flex-shrink-0">URGENT</span>
                  </div>
                  <div className="mt-2 sm:mt-3 space-y-0.5 sm:space-y-1 text-xs sm:text-sm text-gray-700 overflow-hidden">
                    <div className="flex items-center gap-2 min-w-0 overflow-hidden">
                      <User size={14} className="flex-shrink-0" /> <span className="truncate">{task.resident}</span>
                    </div>
                    <div className="flex items-center gap-2 min-w-0 overflow-hidden">
                      <Phone size={14} className="flex-shrink-0" /> <span className="truncate text-xs">{task.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 overflow-hidden">
                      <Clock size={14} className="flex-shrink-0" /> <span className="truncate text-xs">{task.reported}</span>
                    </div>
                  </div>
                  <button className="mt-2 sm:mt-3 px-2 sm:px-3 py-1 bg-red-600 text-white rounded text-xs sm:text-sm hover:bg-red-700 w-full sm:w-auto">
                    Start Work
                  </button>
                </div>
              ))}
            </div>
          </DashboardCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6">
            {/* In Progress */}
            <DashboardCard
              title="⏳ In Progress"
              icon={Clock}
              action={{ label: 'View All', onClick: () => {} }}
            >
              <div className="space-y-2 sm:space-y-3">
                {[
                  { room: '315-C', issue: 'Door Lock Replacement', progress: 60 },
                  { room: '208-A', issue: 'Light Fixture Installation', progress: 40 },
                ].map((task, idx) => (
                  <div key={idx} className="border-l-4 border-yellow-500 pl-3 sm:pl-4 py-2 sm:py-3 bg-yellow-50 rounded">
                    <p className="font-semibold text-gray-900 text-sm sm:text-base">Room {task.room}</p>
                    <p className="text-xs sm:text-sm text-gray-700 mt-1">{task.issue}</p>
                    <div className="mt-2 sm:mt-3">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{task.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-yellow-500 h-2 rounded-full transition-all"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                    </div>
                    <button className="mt-2 sm:mt-3 px-2 sm:px-3 py-1 bg-yellow-600 text-white rounded text-xs sm:text-sm hover:bg-yellow-700 w-full sm:w-auto">
                      Mark Complete
                    </button>
                  </div>
                ))}
              </div>
            </DashboardCard>

            {/* Completed Today */}
            <DashboardCard
              title="✅ Completed Today"
              icon={CheckCircle}
            >
              <div className="space-y-1.5 sm:space-y-2">
                {[
                  'Room 102-A: AC Filter Replacement',
                  'Room 410-D: Bathroom Tile Repair',
                  'Room 205-B: Door Handle Fix',
                ].map((task, idx) => (
                  <div key={idx} className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-green-50 rounded border-l-4 border-green-500">
                    <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0 sm:h-5 sm:w-5" />
                    <p className="text-xs sm:text-sm text-gray-900 break-words">{task}</p>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </div>

          {/* Task Detail View */}
          <DashboardCard
            title="Current Task Detail"
            icon={MapPin}
            className="mt-4 sm:mt-6"
            action={{ label: 'Update Status', onClick: () => { alert('Task status updated'); } }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600">Room Location</p>
                  <p className="text-base sm:text-lg font-semibold text-gray-900 mt-1">Block A, Floor 2, Room 201</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-600">Issue Type</p>
                  <p className="text-base sm:text-lg font-semibold text-gray-900 mt-1">WiFi Router Malfunction</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-600">Priority</p>
                  <span className="inline-block px-2 sm:px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs sm:text-sm font-semibold mt-1">
                    Urgent
                  </span>
                </div>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600">Student Name</p>
                  <p className="text-base sm:text-lg font-semibold text-gray-900 mt-1">Ahmed Ali</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-600">Contact</p>
                  <p className="text-base sm:text-lg font-semibold text-gray-900 mt-1">+20 100 123 4567</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-600">Reported</p>
                  <p className="text-base sm:text-lg font-semibold text-gray-900 mt-1">2 hours ago</p>
                </div>
              </div>
            </div>

            {/* Status Update */}
            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t w-full">
              <p className="text-xs sm:text-sm font-semibold text-gray-600 mb-2 sm:mb-3">Mark Task Status:</p>
              <div className="grid grid-cols-2 sm:flex sm:gap-2 gap-1.5 w-full">
                <button className="w-full sm:w-auto px-2 sm:px-4 py-1.5 sm:py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs sm:text-sm whitespace-nowrap">
                  Start Work
                </button>
                <button className="w-full sm:w-auto px-2 sm:px-4 py-1.5 sm:py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-xs sm:text-sm whitespace-nowrap">
                  In Progress
                </button>
                <button className="w-full sm:w-auto px-2 sm:px-4 py-1.5 sm:py-2 bg-green-500 text-white rounded hover:bg-green-600 text-xs sm:text-sm whitespace-nowrap">
                  Completed
                </button>
                <button className="w-full sm:w-auto px-2 sm:px-4 py-1.5 sm:py-2 bg-gray-500 text-white rounded hover:bg-gray-600 text-xs sm:text-sm whitespace-nowrap">
                  Need Help
                </button>
              </div>
            </div>
          </DashboardCard>
        </DashboardLayout>

        <AIAssistant />
      </div>
    </>
  )
}
