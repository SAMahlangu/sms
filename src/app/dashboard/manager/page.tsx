'use client'

import React from 'react'
import { BarChart3, Home, Users, AlertCircle, MessageCircle, TrendingUp, Grid3x3, CheckCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import StatCard from '@/components/dashboard/StatCard'
import DashboardCard from '@/components/dashboard/DashboardCard'
import AIAssistant from '@/components/dashboard/AIAssistant'

export default function ManagerDashboard() {
  const router = useRouter()
  return (
    <>
      <DashboardLayout
        title="Operations Dashboard 📊"
        subtitle="Manage all residence operations"
        role="manager"
      >
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            label="Total Students"
            value="156"
            changeType="positive"
            change="+8 this month"
            role="manager"
          />
          <StatCard
            icon={Grid3x3}
            label="Occupancy Rate"
            value="94%"
            changeType="positive"
            change="5 available rooms"
            role="manager"
          />
          <StatCard
            icon={AlertCircle}
            label="Maintenance Requests"
            value="12"
            changeType="neutral"
            change="3 urgent"
            role="manager"
          />
          <StatCard
            icon={CheckCircle}
            label="This Month Revenue"
            value="1.2M"
            changeType="positive"
            change="EGP collected"
            role="manager"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room Management */}
          <DashboardCard
            title="Room Management (Quick View)"
            icon={Home}
            action={{ label: 'Full Map', onClick: () => alert('Full room map view. Click on any block to see detailed room status and occupancy.') }}
          >
            <div className="grid grid-cols-4 gap-3">
              {[
                { block: 'A', available: 2, occupied: 18, maintenance: 0 },
                { block: 'B', available: 1, occupied: 19, maintenance: 1 },
                { block: 'C', available: 2, occupied: 18, maintenance: 0 },
                { block: 'D', available: 0, occupied: 20, maintenance: 0 },
              ].map((block) => (
                <div key={block.block} className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-gray-900">Block {block.block}</p>
                  <div className="text-xs space-y-1 mt-3 text-gray-600">
                    <p>🟢 {block.occupied}</p>
                    <p>🟡 {block.available}</p>
                    <p>🔴 {block.maintenance}</p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>

          {/* Student Management */}
          <DashboardCard
            title="Student Management"
            icon={Users}
            action={{ label: 'View All', onClick: () => router.push('/dashboard/admin/students') }}
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">New Arrivals (This Week)</p>
                  <p className="text-sm text-gray-600">3 new students</p>
                </div>
                <span className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm">+3</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">Outstanding Payments</p>
                  <p className="text-sm text-gray-600">5 students pending</p>
                </div>
                <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm">⚠ 5</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">Room Assignments</p>
                  <p className="text-sm text-gray-600">All current & complete</p>
                </div>
                <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm">✓</span>
              </div>
            </div>
          </DashboardCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Maintenance Board */}
          <DashboardCard
            title="Maintenance Board"
            icon={AlertCircle}
            action={{ label: 'Full Board', onClick: () => alert('Full maintenance board showing all requests with filters by status and priority.') }}
          >
            <div className="space-y-3">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-600 uppercase">Open (3)</p>
                {['WiFi issue in Block A', 'Door lock - Room 105', 'AC malfunction'].map((item, i) => (
                  <div key={i} className="p-2 bg-red-50 border-l-4 border-red-500 text-sm text-gray-900">
                    {item}
                  </div>
                ))}
              </div>
              <div className="space-y-2 pt-3 border-t">
                <p className="text-xs font-semibold text-gray-600 uppercase">In Progress (4)</p>
                {['Plumbing repair Block B', 'Light fixtures'].map((item, i) => (
                  <div key={i} className="p-2 bg-yellow-50 border-l-4 border-yellow-500 text-sm text-gray-900">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>

          {/* Announcement Creator */}
          <DashboardCard
            title="Send Announcement"
            icon={MessageCircle}
            action={{ label: 'Send Now', onClick: () => { alert('Announcement sent to all students!'); router.push('/dashboard/manager/announcements'); } }}
          >
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Announcement title..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <textarea
                placeholder="Your message here..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
              />
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-900">Send to:</label>
                <div className="flex gap-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="target" defaultChecked />
                    <span className="text-sm">All Students</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="target" />
                    <span className="text-sm">Specific Block</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="target" />
                    <span className="text-sm">Specific Room</span>
                  </label>
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Activity Log */}
        <DashboardCard
          title="Recent Activity"
          icon={TrendingUp}
          className="mt-6"
        >
          <div className="space-y-3 divide-y">
            {[
              { time: '2 hours ago', action: 'Room 201 - Maintenance completed', status: 'completed' },
              { time: '5 hours ago', action: 'New student assigned to Block B-305', status: 'info' },
              { time: '1 day ago', action: 'Payment reminder sent to 5 students', status: 'warning' },
              { time: '2 days ago', action: 'Quarterly inspection finished', status: 'completed' },
            ].map((log, idx) => (
              <div key={idx} className="py-3 first:pt-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{log.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{log.time}</p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      log.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : log.status === 'warning'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {log.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </DashboardLayout>

      <AIAssistant />
    </>
  )
}
