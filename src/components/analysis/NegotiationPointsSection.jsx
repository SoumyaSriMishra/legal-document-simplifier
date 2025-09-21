import React from 'react'

export default function NegotiationPointsSection({ analysis }) {
  const negotiationPoints = analysis?.negotiationPoints || []
  if (negotiationPoints.length === 0) return null

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="text-blue-600 mr-2">💼</span>
        Negotiation Opportunities
      </h2>

      <div className="space-y-6">
        {negotiationPoints.map((point, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-5">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-blue-800 text-lg">{point.title}</h3>
              <span className={`px-3 py-1 text-xs rounded-full font-medium ${getPriorityColor(point.priority)}`}>
                {(point.priority || 'unknown').toUpperCase()} PRIORITY
              </span>
            </div>

            {point.rationale && <p className="text-sm text-gray-600 mb-4">{point.rationale}</p>}

            {point.suggestedLanguage && (
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h4 className="font-medium text-blue-800 mb-2">Suggested Language:</h4>
                <p className="text-sm text-blue-700 italic">"{point.suggestedLanguage}"</p>
              </div>
            )}

            {Array.isArray(point.fallbackOptions) && point.fallbackOptions.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Fallback Options:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {point.fallbackOptions.map((option, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2 text-blue-600">•</span>
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
