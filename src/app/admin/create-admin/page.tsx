'use client'

import { useState } from 'react'
import { Home, User, Mail, Lock, Shield } from 'lucide-react'

export default function CreateAdminPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [credentials, setCredentials] = useState({ email: '', password: '' })

  const handleCreateAdmin = async () => {
    setIsLoading(true)
    setError('')
    setSuccess(false)

    try {
      const response = await fetch('/api/admin/create-admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'admin@staynova.com',
          password: 'Admin123!',
          name: 'Admin User'
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create admin user')
      }

      setSuccess(true)
      setCredentials({
        email: data.loginCredentials.email,
        password: data.loginCredentials.password
      })

    } catch (error: any) {
      setError(error.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex items-center justify-center space-x-2 mb-8">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold text-black">STAYNOVA-APARTMENTS</span>
        </div>
        
        <div className="bg-white py-8 px-4 shadow-lg rounded-2xl sm:px-10">
          <div className="text-center mb-6">
            <Shield className="w-12 h-12 text-black mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-black mb-2">
              Create Admin User
            </h2>
            <p className="text-gray-600">
              Set up an admin account for your apartment rental platform
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm mb-6">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg text-sm mb-6">
              <div className="font-semibold mb-2">✅ Admin user created successfully!</div>
              <div className="text-sm">
                <div><strong>Email:</strong> {credentials.email}</div>
                <div><strong>Password:</strong> {credentials.password}</div>
              </div>
              <div className="mt-3 text-xs">
                You can now login at <a href="/auth/signin" className="underline">/auth/signin</a>
              </div>
            </div>
          )}

          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <User className="w-5 h-5 text-gray-500" />
              <div>
                <div className="font-medium">Name</div>
                <div className="text-sm text-gray-600">Admin User</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-gray-500" />
              <div>
                <div className="font-medium">Email</div>
                <div className="text-sm text-gray-600">admin@staynova.com</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Lock className="w-5 h-5 text-gray-500" />
              <div>
                <div className="font-medium">Password</div>
                <div className="text-sm text-gray-600">Admin123!</div>
              </div>
            </div>
          </div>

          <button
            onClick={handleCreateAdmin}
            disabled={isLoading || success}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Creating Admin...' : success ? 'Admin Created!' : 'Create Admin User'}
          </button>

          <div className="mt-6 text-center">
            <a 
              href="/auth/signin" 
              className="text-sm text-gray-600 hover:text-black"
            >
              Go to Login Page
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
