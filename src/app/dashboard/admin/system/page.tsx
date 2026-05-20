'use client'

import { motion } from 'framer-motion'
import { Server, Clock, Database, Zap, AlertCircle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui'

export default function SystemPage() {
  const systemStatus = [
    { name: 'API Server', status: 'online', uptime: '99.9%', icon: Server },
    { name: 'Database', status: 'online', uptime: '99.95%', icon: Database },
    { name: 'Cache System', status: 'online', uptime: '99.8%', icon: Zap },
    { name: 'Auth Service', status: 'online', uptime: '99.99%', icon: CheckCircle },
  ]

  const systemMetrics = [
    { label: 'CPU Usage', value: '24%', max: '100%', color: 'bg-green-500' },
    { label: 'Memory Usage', value: '62%', max: '100%', color: 'bg-yellow-500' },
    { label: 'Disk Space', value: '45%', max: '100%', color: 'bg-green-500' },
    { label: 'Network I/O', value: '18%', max: '100%', color: 'bg-blue-500' },
  ]

  const recentLogs = [
    { timestamp: '2024-05-18 14:32:15', level: 'INFO', message: 'User john_student logged in', service: 'Auth' },
    { timestamp: '2024-05-18 14:28:42', level: 'INFO', message: 'Database backup completed', service: 'Database' },
    { timestamp: '2024-05-18 14:15:23', level: 'WARNING', message: 'High memory usage detected', service: 'System' },
    { timestamp: '2024-05-18 13:45:10', level: 'INFO', message: 'Maintenance request created', service: 'API' },
    { timestamp: '2024-05-18 13:20:55', level: 'INFO', message: 'Analytics data synced', service: 'Analytics' },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Administration</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Monitor system health and manage configuration</p>
      </motion.div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Status</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {systemStatus.map((service, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{service.name}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <service.icon className={`h-5 w-5 ${service.status === 'online' ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-sm font-semibold ${service.status === 'online' ? 'text-green-600' : 'text-red-600'}`}>
                        {service.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Uptime: {service.uptime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* System Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Performance Metrics</h2>
        <div className="grid gap-6">
          {systemMetrics.map((metric, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900 dark:text-white">{metric.label}</p>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">{metric.value} / {metric.max}</p>
                </div>
                <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${metric.color}`}
                    style={{ width: metric.value }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* System Logs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Recent System Logs</CardTitle>
            <Button size="sm" variant="outline">Export</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentLogs.map((log, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-3 rounded-lg bg-gray-50 dark:bg-dark-700/50 border border-gray-200 dark:border-dark-700"
                >
                  <div className={`p-2 rounded ${log.level === 'WARNING' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'}`}>
                    {log.level === 'WARNING' ? (
                      <AlertCircle className="h-4 w-4" />
                    ) : (
                      <CheckCircle className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-gray-500">{log.timestamp}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${log.level === 'WARNING' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>
                        {log.level}
                      </span>
                      <span className="text-xs font-medium text-gray-500">[{log.service}]</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{log.message}</p>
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
