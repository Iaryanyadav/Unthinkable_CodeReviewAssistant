import React from 'react'
import { Code, BarChart3 } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Code className="h-8 w-8 text-primary-600" />
            <h1 className="text-2xl font-bold text-gray-900">
              Code Review Assistant
            </h1>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <BarChart3 className="h-5 w-5" />
            <span>Automated Code Analysis</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
