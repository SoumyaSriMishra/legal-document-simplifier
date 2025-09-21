import React from 'react'
import { getRiskColor } from './utils'

export default function RedFlagsSection({ analysis }) {
  const items = Array.isArray(analysis?.redFlags) ? analysis.redFlags : []
  if (!items.length) return null
  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-indigo-900 mb-4">🚩 Red Flags & Deal Breakers</h2>
      <div className="space-y-4">
        {items.map((flag, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-l-4 ${
              flag.severity === 'critical' ? 'bg-red-100 border-red-500' :
              flag.severity === 'major' ? 'bg-orange-100 border-orange-500' :
              'bg-yellow-100 border-yellow-500'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className={`font-semibold ${
                  flag.severity === 'critical' ? 'text-red-800' :
                  flag.severity === 'major' ? 'text-orange-800' :
                  'text-yellow-800'
                }`}>
                  {flag.title}
                </h3>
                <p className={`text-sm mt-1 ${
                  flag.severity === 'critical' ? 'text-red-700' :
                  flag.severity === 'major' ? 'text-orange-700' :
                  'text-yellow-700'
                }`}>
                  {flag.description}
                </p>
                {flag.location && (
                  <p className="text-xs text-gray-600 mt-2"><strong>Found in:</strong> {flag.location}</p>
                )}
              </div>
              <span className={`px-2 py-1 text-xs rounded ${getRiskColor(flag.severity)}`}>
                {String(flag.severity || '').toUpperCase()}
              </span>
            </div>
            {flag.actionRequired && (
              <div className="mt-3 bg-white p-3 rounded border">
                <h4 className="font-medium text-gray-800">Action Required:</h4>
                <p className="text-sm text-gray-600">{flag.actionRequired}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
