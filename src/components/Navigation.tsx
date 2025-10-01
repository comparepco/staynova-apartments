'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import { Menu, X, User, Home, Calendar, Settings } from 'lucide-react'
import MobileNavigation from './MobileNavigation'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { data: session } = useSession()

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-black leading-tight">STAYNOVA</span>
                  <span className="text-sm text-gray-500 font-medium">APARTMENTS</span>
                </div>
              </Link>
            </div>

            {/* Main Navigation */}
            <div className="hidden md:flex items-center space-x-1 bg-gray-50 rounded-full px-2 py-1">
              <Link 
                href="/properties" 
                className="px-4 py-2 text-gray-700 hover:text-black hover:bg-white rounded-full transition-all duration-200 font-medium"
              >
                Properties
              </Link>
              <Link 
                href="/about" 
                className="px-4 py-2 text-gray-700 hover:text-black hover:bg-white rounded-full transition-all duration-200 font-medium"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="px-4 py-2 text-gray-700 hover:text-black hover:bg-white rounded-full transition-all duration-200 font-medium"
              >
                Contact
              </Link>
            </div>

            {/* User Actions */}
            <div className="hidden md:flex items-center space-x-3">
              {session ? (
                <div className="flex items-center space-x-3">
                  {/* Admin Link */}
                  {session.user.role === 'ADMIN' && (
                    <Link 
                      href="/admin" 
                      className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm font-medium">Admin</span>
                    </Link>
                  )}
                  
                  {/* Bookings Link */}
                  <Link 
                    href="/bookings" 
                    className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">My Bookings</span>
                  </Link>
                  
                  {/* User Info */}
                  <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg">
                    <User className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-800">
                      {session.user.name || session.user.email}
                    </span>
                  </div>
                  
                  {/* Sign Out Button */}
                  <button
                    onClick={() => signOut()}
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => signIn()}
                    className="text-gray-600 hover:text-black transition-colors font-medium"
                  >
                    Sign In
                  </button>
                  <Link
                    href="/auth/signup"
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-1">
              {/* Main Navigation Links */}
              <div className="space-y-1 mb-4">
                <Link 
                  href="/properties" 
                  className="flex items-center px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                >
                  Properties
                </Link>
                <Link 
                  href="/about" 
                  className="flex items-center px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                >
                  About
                </Link>
                <Link 
                  href="/contact" 
                  className="flex items-center px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                >
                  Contact
                </Link>
              </div>
              
              {/* User Section */}
              {session ? (
                <div className="pt-4 border-t border-gray-200 space-y-1">
                  {/* User Info */}
                  <div className="flex items-center px-4 py-3 bg-gray-50 rounded-lg mb-3">
                    <User className="w-5 h-5 text-gray-600 mr-3" />
                    <div>
                      <div className="font-medium text-gray-800">
                        {session.user.name || session.user.email}
                      </div>
                    </div>
                  </div>
                  
                  {/* Admin Link */}
                  {session.user.role === 'ADMIN' && (
                    <Link 
                      href="/admin" 
                      className="flex items-center px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Settings className="w-5 h-5 mr-3" />
                      Admin Dashboard
                    </Link>
                  )}
                  
                  {/* Bookings Link */}
                  <Link 
                    href="/bookings" 
                    className="flex items-center px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <Calendar className="w-5 h-5 mr-3" />
                    My Bookings
                  </Link>
                  
                  {/* Sign Out Button */}
                  <button
                    onClick={() => signOut()}
                    className="flex items-center w-full px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <button
                    onClick={() => signIn()}
                    className="flex items-center w-full px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  >
                    Sign In
                  </button>
                  <Link
                    href="/auth/signup"
                    className="flex items-center justify-center w-full px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>

      {/* Mobile Navigation */}
      <MobileNavigation />
    </>
  )
}
