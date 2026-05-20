// src/app/page.tsx
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Home, Users, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { isAuthenticated } from '@/lib/session'

export default function HomePage() {
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    // Check if user is already authenticated
    if (isAuthenticated()) {
      // Redirect to dashboard if logged in
      router.replace('/dashboard')
    }
    setIsCheckingAuth(false)
  }, [router])

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary-50 to-dark-50 dark:from-dark-950 dark:to-primary-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 to-dark-50 dark:from-dark-950 dark:to-primary-950">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Home className="h-8 w-8 text-primary-600" />
          <span className="font-display text-xl font-bold text-primary-900 dark:text-white">
            SmartResidence
          </span>
        </div>
        <div className="flex gap-4">
          <Link
            href="/auth/login"
            className="rounded-lg px-6 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          >
            Sign In
          </Link>
          <Link
            href="/auth/register"
            className="rounded-lg bg-primary-600 px-6 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-5xl font-bold text-gray-900 dark:text-white sm:text-6xl lg:text-7xl"
          >
            AI-Powered Residence Management
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-xl text-gray-600 dark:text-gray-300"
          >
            Streamline accommodation management with intelligent room allocation, predictive
            maintenance, and real-time analytics for modern universities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <Link
              href="/auth/register"
              className="flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-8 py-3 font-medium text-white hover:bg-primary-700 transition-colors"
            >
              Start Free <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="#features"
              className="flex items-center justify-center rounded-lg border border-gray-300 px-8 py-3 font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-4xl font-bold text-gray-900 dark:text-white">
            Powerful Features
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: <Users className="h-8 w-8" />,
                title: 'Smart Allocation',
                description: 'AI-powered room allocation based on preferences and optimization',
              },
              {
                icon: <BarChart3 className="h-8 w-8" />,
                title: 'Advanced Analytics',
                description: 'Real-time occupancy tracking and predictive insights',
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: 'Efficient Management',
                description: 'Streamlined maintenance, payments, and communications',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="mb-4 text-primary-600">{feature.icon}</div>
                <h3 className="mb-2 font-display text-xl font-bold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-4 py-12 dark:border-gray-800 dark:bg-dark-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © 2024 Smart Residence Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
