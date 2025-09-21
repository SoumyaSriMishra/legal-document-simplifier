import React from 'react'
import { getRiskColor } from './utils'

export default function NegotiationPoints({ analysis }) {
  const items = Array.isArray(analysis?.negotiationPoints) ? analysis.negotiationPoints : []
  if (!items.length) return null
  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-indigo-900 mb-4">💼 Negotiation Opportunities</h2>
      <div className="space-y-4">
        {items.map((point, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-blue-800">{point.title}</h3>
              <span className={`px-2 py-1 text-xs rounded ${getRiskColor(point.priority)}`}>
                {String(point.priority || '').toUpperCase()} PRIORITY
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-3">{point.rationale}</p>
            {point.suggestedLanguage && (
              <div className="bg-blue-50 p-3 rounded">
                <h4 className="font-medium text-blue-800 mb-1">Suggested Language:</h4>
                <p className="text-sm text-blue-700 italic">"{point.suggestedLanguage}"</p>
              </div>
            )}
            {Array.isArray(point.fallbackOptions) && point.fallbackOptions.length > 0 && (
              <div className="mt-3">
                <h4 className="font-medium text-gray-700 mb-1">Fallback Options:</h4>
                <ul className="text-sm text-gray-600">
                  {point.fallbackOptions.map((option, idx) => (
                    <li key={idx} className="flex items-start"><span className="mr-2">•</span><span>{option}</span></li>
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
