import React from 'react'

export default function TimelineSection({ analysis }) {
  const items = Array.isArray(analysis?.timeline) ? analysis.timeline : []
  if (!items.length) return null
  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-indigo-900 mb-4">📅 Important Dates & Timeline</h2>
      <div className="space-y-4">
        {items.map((event, index) => (
          <div key={index} className="flex items-start space-x-4 p-3 rounded-lg bg-gray-50">
            <div className="flex-shrink-0 w-20 text-center">
              <div className="text-sm font-semibold text-blue-600">{event.when || '—'}</div>
              <div className="text-xs text-gray-500">{event.date || ''}</div>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">{event.title}</h3>
              <p className="text-sm text-gray-600">{event.description}</p>
              {event.action && (
                <p className="text-xs text-blue-600 mt-1"><strong>Action needed:</strong> {event.action}</p>
              )}
            </div>
            {event.critical && (
              <div className="flex-shrink-0">
                <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded">CRITICAL</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
