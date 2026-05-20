'use client'

import { motion } from 'framer-motion'
import { Lock, Shield, Eye, Key, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui'

export default function SecurityPage() {
  const securityStatus = [
    { label: 'SSL/TLS Encryption', status: 'Enabled', icon: Lock, color: 'text-green-600' },
    { label: 'Two-Factor Auth', status: 'Available', icon: Key, color: 'text-green-600' },
    { label: 'Access Logs', status: 'Active', icon: Eye, color: 'text-green-600' },
    { label: 'Data Backups', status: 'Daily', icon: Shield, color: 'text-green-600' },
  ]

  const recentActivity = [
    { timestamp: '2024-05-18 14:32:15', user: 'john_student', action: 'Login Successful', ipAddress: '192.168.1.100', status: 'success' },
    { timestamp: '2024-05-18 14:15:23', user: 'admin_user', action: 'User Created', ipAddress: '192.168.1.50', status: 'success' },
    { timestamp: '2024-05-18 13:45:10', user: 'jane_student', action: 'Password Changed', ipAddress: '192.168.1.150', status: 'success' },
    { timestamp: '2024-05-18 13:20:55', user: 'unknown', action: 'Failed Login Attempt', ipAddress: '203.0.113.45', status: 'warning' },
    { timestamp: '2024-05-18 12:50:30', user: 'manager@university.edu', action: 'Permissions Updated', ipAddress: '192.168.1.75', status: 'success' },
  ]

  const securityAlerts = [
    { type: 'warning', title: 'Failed Login Attempts', description: 'Multiple failed login attempts detected from external IP', action: 'Review' },
    { type: 'info', title: 'Certificate Expiry', description: 'SSL certificate expires in 45 days', action: 'Renew' },
    { type: 'success', title: 'Backup Status', description: 'Daily backup completed successfully', action: 'Details' },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Security & Privacy</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage security settings and access controls</p>
      </motion.div>

      {/* Security Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security Status</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {securityStatus.map((item, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{item.label}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <item.icon className={`h-5 w-5 ${item.color}`} />
                      <span className={`text-sm font-semibold ${item.color}`}>{item.status}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Security Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security Alerts</h2>
        <div className="space-y-3">
          {securityAlerts.map((alert, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${
                    alert.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                    alert.type === 'success' ? 'bg-green-100 text-green-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    {alert.type === 'warning' ? <AlertTriangle className="h-5 w-5" /> : <Shield className="h-5 w-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{alert.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{alert.description}</p>
                  </div>
                  <Button size="sm" variant="outline">{alert.action}</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Access Activity Log */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Recent Access Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-dark-700">
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Timestamp</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">User</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Action</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">IP Address</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.map((activity, i) => (
                    <tr key={i} className="border-b border-gray-100 dark:border-dark-700 hover:bg-gray-50 dark:hover:bg-dark-700/50">
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{activity.timestamp}</td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{activity.user}</td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{activity.action}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{activity.ipAddress}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                          activity.status === 'success' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                        }`}>
                          {activity.status === 'success' ? 'Success' : 'Warning'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Security Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Security Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-dark-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Enforce Strong Passwords</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Require minimum 8 characters with uppercase, lowercase, and numbers</p>
                </div>
                <Button size="sm">Configure</Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-dark-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Session Timeout</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Currently set to 24 hours of inactivity</p>
                </div>
                <Button size="sm">Configure</Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-dark-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">API Rate Limiting</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Limit API requests to prevent abuse</p>
                </div>
                <Button size="sm">Configure</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
