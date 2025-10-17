import React from 'react'
import { File, Calendar, Eye, Trash2, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const ReviewCard = ({ review, onDelete }) => {
  const navigate = useNavigate()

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
      month: 'short',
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

  const handleDelete = async (e) => {
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        const response = await fetch(`/api/reviews/${review.id}`, {
          method: 'DELETE'
        })
        if (response.ok) {
          onDelete(review.id)
        }
      } catch (error) {
        console.error('Error deleting review:', error)
      }
    }
  }

  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
      onClick={() => navigate(`/review/${review.id}`)}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{getFileIcon(review.filename)}</span>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 truncate max-w-xs">
                {review.filename}
              </h3>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Calendar className="h-4 w-4 mr-1" />
                {formatDate(review.created_at)}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
              title="Delete review"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <Eye className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="text-center">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(review.readability_score)}`}>
              {review.readability_score.toFixed(1)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Readability</p>
          </div>
          <div className="text-center">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(review.maintainability_score)}`}>
              {review.maintainability_score.toFixed(1)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Maintainability</p>
          </div>
          <div className="text-center">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(review.security_score)}`}>
              {review.security_score.toFixed(1)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Security</p>
          </div>
          <div className="text-center">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(review.performance_score)}`}>
              {review.performance_score.toFixed(1)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Performance</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-gray-600">
              Overall: {((review.readability_score + review.maintainability_score + review.security_score + review.performance_score) / 4).toFixed(1)}/10
            </span>
          </div>
          <span className="text-xs text-gray-400">
            Click to view details
          </span>
        </div>
      </div>
    </div>
  )
}

export default ReviewCard
