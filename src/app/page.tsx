'use client'

import { useState } from 'react'
import ChatInterface from '@/components/ChatInterface'
import Sidebar from '@/components/Sidebar'
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline'

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  return (
    <main className={`flex h-screen ${isDarkMode ? 'dark' : ''}`}>
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white">AI Learning Companion</h1>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isDarkMode ? (
              <SunIcon className="h-6 w-6 text-gray-200" />
            ) : (
              <MoonIcon className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </header>
        <ChatInterface />
      </div>
    </main>
  )
} 