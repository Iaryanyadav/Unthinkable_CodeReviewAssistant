import React from 'react'
import { BarChart3, TrendingUp, FileText, Star } from 'lucide-react'

const StatsCard = ({ stats }) => {
  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const formatFileTypes = (fileTypes) => {
    return Object.entries(fileTypes)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([ext, count]) => `${ext} (${count})`)
      .join(', ')
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Reviews</p>
            <p className="text-3xl font-bold text-gray-900">{stats.total_reviews}</p>
          </div>
          <FileText className="h-8 w-8 text-primary-600" />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Avg Readability</p>
            <p className={`text-3xl font-bold ${getScoreColor(stats.average_readability)}`}>
              {stats.average_readability.toFixed(1)}
            </p>
          </div>
          <BarChart3 className="h-8 w-8 text-primary-600" />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Avg Maintainability</p>
            <p className={`text-3xl font-bold ${getScoreColor(stats.average_maintainability)}`}>
              {stats.average_maintainability.toFixed(1)}
            </p>
          </div>
          <TrendingUp className="h-8 w-8 text-primary-600" />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Avg Security</p>
            <p className={`text-3xl font-bold ${getScoreColor(stats.average_security)}`}>
              {stats.average_security.toFixed(1)}
            </p>
          </div>
          <Star className="h-8 w-8 text-primary-600" />
        </div>
      </div>

      {stats.file_types && Object.keys(stats.file_types).length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2 lg:col-span-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">File Types Analyzed</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(stats.file_types)
              .sort(([,a], [,b]) => b - a)
              .map(([ext, count]) => (
                <span 
                  key={ext}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                >
                  {ext} ({count})
                </span>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default StatsCard
