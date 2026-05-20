'use client'

import React from 'react'
import { BarChart3, Users, AlertCircle, TrendingUp, Lock, Shield } from 'lucide-react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import StatCard from '@/components/dashboard/StatCard'
import DashboardCard from '@/components/dashboard/DashboardCard'
import AIAssistant from '@/components/dashboard/AIAssistant'

export default function AdminDashboard() {
  const router = useRouter()

  return (
    <>
      <DashboardLayout
        title="System Control Center 🔐"
        subtitle="Full system monitoring & management"
        role="admin"
      >
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            label="Total Users"
            value="287"
            changeType="positive"
            change="+15 this month"
            role="admin"
          />
          <StatCard
            icon={BarChart3}
            label="Active Sessions"
            value="45"
            changeType="positive"
            change="System healthy"
            role="admin"
          />
          <StatCard
            icon={AlertCircle}
            label="System Alerts"
            value="2"
            changeType="neutral"
            change="1 warning"
            role="admin"
          />
          <StatCard
            icon={TrendingUp}
            label="Total Revenue"
            value="3.8M"
            changeType="positive"
            change="EGP this semester"
            role="admin"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Analytics Section */}
            <DashboardCard
              title="Analytics Overview"
              icon={BarChart3}
              action={{ label: 'View Details', onClick: () => alert('Analytics details loaded. Navigate to full analytics dashboard for more insights.') }}
            >
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Occupancy Trend</p>
                  <div className="flex items-end gap-1 h-20 mt-2">
                    {[45, 52, 61, 75, 82, 88, 92, 95].map((val, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                        style={{ height: `${(val / 100) * 100}%` }}
                        title={`${val}%`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Last 8 months trend</p>
                </div>
              </div>
            </DashboardCard>

            {/* Maintenance Frequency */}
            <DashboardCard
              title="Maintenance Frequency"
              icon={AlertCircle}
            >
              <div className="space-y-3">
                {[
                  { type: 'Electrical', count: 34, percent: 28 },
                  { type: 'Plumbing', count: 28, percent: 23 },
                  { type: 'HVAC', count: 26, percent: 21 },
                  { type: 'Others', count: 34, percent: 28 },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-900 font-semibold">{item.type}</span>
                      <span className="text-gray-600">{item.count} cases</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* User Management */}
            <DashboardCard
              title="User Management"
              icon={Users}
              action={{ label: 'Manage', onClick: () => router.push('/dashboard/admin/students') }}
            >
              <div className="space-y-3">
                {[
                  { role: 'Students', count: 156, status: 'active' },
                  { role: 'Managers', count: 8, status: 'active' },
                  { role: 'Maintenance Staff', count: 12, status: 'active' },
                  { role: 'Admins', count: 3, status: 'active' },
                ].map((user, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">{user.role}</p>
                      <p className="text-sm text-gray-600">{user.count} accounts</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      {user.status}
                    </span>
                  </div>
                ))}
              </div>
            </DashboardCard>

            {/* Security Status */}
            <DashboardCard
              title="Security Status"
              icon={Shield}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 border-l-4 border-green-500 rounded">
                  <div>
                    <p className="font-semibold text-gray-900">SSL Certificate</p>
                    <p className="text-sm text-gray-600">Valid until Dec 2025</p>
                  </div>
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 border-l-4 border-green-500 rounded">
                  <div>
                    <p className="font-semibold text-gray-900">Backup Status</p>
                    <p className="text-sm text-gray-600">Last backup: Today 3 AM</p>
                  </div>
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                  <div>
                    <p className="font-semibold text-gray-900">Firewall Rules</p>
                    <p className="text-sm text-gray-600">12 rules active</p>
                  </div>
                  <span className="text-yellow-600 font-bold">⚠</span>
                </div>
              </div>
            </DashboardCard>
          </div>

          {/* Login & Security Logs */}
          <DashboardCard
            title="Recent Login Activity"
            icon={Lock}
            className="mt-6"
            action={{ label: 'View Full Log', onClick: () => alert('Full security logs displayed. Export options available in logs management page.') }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold text-gray-900">User</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-900">Role</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-900">Time</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {[
                    { user: 'admin@system.com', role: 'Admin', time: '2 min ago', status: 'Success' },
                    { user: 'manager1@resident.com', role: 'Manager', time: '15 min ago', status: 'Success' },
                    { user: 'maint.ahmed@system.com', role: 'Maintenance', time: '1 hour ago', status: 'Success' },
                    { user: 'unknown.user@gmail.com', role: 'Student', time: '3 hours ago', status: 'Failed' },
                  ].map((log, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900">{log.user}</td>
                      <td className="px-4 py-3 text-gray-600">{log.role}</td>
                      <td className="px-4 py-3 text-gray-600">{log.time}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            log.status === 'Success'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>

          {/* System Control */}
          <DashboardCard
            title="System Control"
            icon={Shield}
            className="mt-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <p className="font-semibold text-gray-900">Generate Report</p>
                <p className="text-sm text-gray-600 mt-1">Export system metrics</p>
              </button>
              <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <p className="font-semibold text-gray-900">Database Backup</p>
                <p className="text-sm text-gray-600 mt-1">Create full backup</p>
              </button>
              <button className="p-4 border border-red-300 rounded-lg hover:bg-red-50 transition-colors text-left">
                <p className="font-semibold text-red-700">System Logs</p>
                <p className="text-sm text-red-600 mt-1">View error logs</p>
              </button>
            </div>
          </DashboardCard>
      </DashboardLayout>

      <AIAssistant />
    </>
  )
}
