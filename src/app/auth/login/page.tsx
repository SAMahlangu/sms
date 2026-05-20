// src/app/auth/login/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button, Card, CardContent, CardHeader, CardTitle, Input } from '@/components/ui'
import { authService } from '@/services/auth'
import { setSession } from '@/lib/session'
import { Home, Loader2, Mail, Lock, ArrowLeft } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const result = await authService.login(formData)
      
      // Store tokens in localStorage and as cookies via setSession
      setSession(result.tokens.accessToken, result.tokens.refreshToken)
      
      // Also set as document cookies for server-side middleware
      document.cookie = `accessToken=${result.tokens.accessToken}; path=/; max-age=86400; SameSite=Lax`
      document.cookie = `refreshToken=${result.tokens.refreshToken}; path=/; max-age=604800; SameSite=Lax`
      
      // Redirect based on role
      const roleRoutes = {
        STUDENT: '/dashboard/student',
        ADMIN: '/dashboard/admin',
        RESIDENCE_MANAGER: '/dashboard/manager',
        MAINTENANCE_STAFF: '/dashboard/maintenance',
      }
      
      const route = roleRoutes[result.user.role as keyof typeof roleRoutes]
      router.push(route || '/dashboard/student')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-dark-50 dark:from-dark-950 dark:to-primary-950 flex items-center justify-center p-4 relative">
      {/* Home Button */}
      <button
        onClick={() => router.push('/')}
        className="absolute top-6 left-6 flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors shadow-sm"
        title="Go to home"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="text-sm font-medium hidden sm:inline">Back</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 mb-4">
              <Home className="h-6 w-6 text-primary-600" />
              <span className="font-display text-xl font-bold">SmartResidence</span>
            </div>
            <CardTitle>Sign In</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-900/20 dark:text-red-200">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-medium">Username</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>

              <div className="text-center text-sm">
                Don&apos;t have an account?{' '}
                <Link
                  href="/auth/register"
                  className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
                >
                  Sign up
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <p className="mt-4 text-center text-xs text-gray-600 dark:text-gray-400">
          Demo credentials: username: admin | password: admin123
        </p>
      </motion.div>
    </div>
  )
}
