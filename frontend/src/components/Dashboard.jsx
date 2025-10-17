import React, { useState, useEffect } from 'react'
import FileUpload from './FileUpload'
import ReviewCard from './ReviewCard'
import StatsCard from './StatsCard'
import { RefreshCw, AlertCircle } from 'lucide-react'

const Dashboard = () => {
  const [reviews, setReviews] = useState([])
  const [stats, setStats] = useState({
    total_reviews: 0,
    average_readability: 0,
    average_maintainability: 0,
    average_security: 0,
    average_performance: 0,
    file_types: {}
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews')
      if (!response.ok) {
        throw new Error('Failed to fetch reviews')
      }
      const data = await response.json()
      setReviews(data.reverse()) // Show newest first
    } catch (error) {
      setError('Failed to load reviews: ' + error.message)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats')
      if (!response.ok) {
        throw new Error('Failed to fetch stats')
      }
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const handleUploadSuccess = (newReview) => {
    setReviews(prev => [newReview, ...prev])
    fetchStats()
  }

  const handleUploadError = (error) => {
    setError(error)
  }

  const handleDeleteReview = (reviewId) => {
    setReviews(prev => prev.filter(review => review.id !== reviewId))
    fetchStats()
  }

  const refreshData = () => {
    setLoading(true)
    setError(null)
    Promise.all([fetchReviews(), fetchStats()])
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refreshData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Code Review Dashboard
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Upload your code files for automated analysis and get detailed feedback on 
          readability, maintainability, security, and performance.
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <div>
            <p className="text-red-800 font-medium">Error</p>
            <p className="text-red-700">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-red-600 hover:text-red-800 ml-auto"
          >
            ×
          </button>
        </div>
      )}

      {/* File Upload */}
      <section className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
          Upload Code for Review
        </h2>
        <FileUpload 
          onUploadSuccess={handleUploadSuccess}
          onUploadError={handleUploadError}
        />
      </section>

      {/* Stats */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Statistics</h2>
          <button
            onClick={refreshData}
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
        </div>
        <StatsCard stats={stats} />
      </section>

      {/* Reviews */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Recent Reviews ({reviews.length})
        </h2>
        
        {reviews.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h3>
            <p className="text-gray-600">Upload your first code file to get started with automated code reviews.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                onDelete={handleDeleteReview}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Dashboard
