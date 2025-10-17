import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, File, Calendar, Star, AlertTriangle, CheckCircle, Info } from 'lucide-react'

const ReviewDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [review, setReview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const response = await fetch(`/api/reviews/${id}`)
        if (!response.ok) {
          throw new Error('Review not found')
        }
        const data = await response.json()
        setReview(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchReview()
  }, [id])

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600 bg-green-100'
    if (score >= 6) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getScoreLabel = (score) => {
    if (score >= 8) return 'Excellent'
    if (score >= 6) return 'Good'
    return 'Needs Improvement'
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getFileIcon = (filename) => {
    const extension = filename.split('.').pop().toLowerCase()
    const iconMap = {
      'py': '🐍',
      'js': '📜',
      'ts': '🔷',
      'jsx': '⚛️',
      'tsx': '⚛️',
      'java': '☕',
      'cpp': '⚙️',
      'c': '⚙️',
      'cs': '🔷',
      'php': '🐘',
      'rb': '💎',
      'go': '🐹',
      'rs': '🦀',
      'kt': '🔷',
      'swift': '🍎'
    }
    return iconMap[extension] || '📄'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading review details...</p>
        </div>
      </div>
    )
  }

  if (error || !review) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review Not Found</h2>
        <p className="text-gray-600 mb-4">{error || 'The requested review could not be found.'}</p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={() => navigate('/')}
          className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{getFileIcon(review.filename)}</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{review.filename}</h1>
            <div className="flex items-center text-sm text-gray-500 space-x-4">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(review.created_at)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4" />
                <span>
                  Overall: {((review.readability_score + review.maintainability_score + review.security_score + review.performance_score) / 4).toFixed(1)}/10
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scores */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-2 ${getScoreColor(review.readability_score)}`}>
            {review.readability_score.toFixed(1)}/10
          </div>
          <h3 className="font-semibold text-gray-900">Readability</h3>
          <p className="text-sm text-gray-600">{getScoreLabel(review.readability_score)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-2 ${getScoreColor(review.maintainability_score)}`}>
            {review.maintainability_score.toFixed(1)}/10
          </div>
          <h3 className="font-semibold text-gray-900">Maintainability</h3>
          <p className="text-sm text-gray-600">{getScoreLabel(review.maintainability_score)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-2 ${getScoreColor(review.security_score)}`}>
            {review.security_score.toFixed(1)}/10
          </div>
          <h3 className="font-semibold text-gray-900">Security</h3>
          <p className="text-sm text-gray-600">{getScoreLabel(review.security_score)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-2 ${getScoreColor(review.performance_score)}`}>
            {review.performance_score.toFixed(1)}/10
          </div>
          <h3 className="font-semibold text-gray-900">Performance</h3>
          <p className="text-sm text-gray-600">{getScoreLabel(review.performance_score)}</p>
        </div>
      </div>

      {/* Code Content */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <File className="h-5 w-5" />
          <span>Code Content</span>
        </h2>
        <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <pre className="text-gray-100 text-sm">
            <code>{review.code_content}</code>
          </pre>
        </div>
      </div>

      {/* Review Report */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Info className="h-5 w-5" />
          <span>Detailed Analysis</span>
        </h2>
        <div className="prose max-w-none">
          <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
            {review.review_report}
          </div>
        </div>
      </div>

      {/* Suggestions */}
      {review.suggestions && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <CheckCircle className="h-5 w-5" />
            <span>Improvement Suggestions</span>
          </h2>
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {review.suggestions}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ReviewDetail
