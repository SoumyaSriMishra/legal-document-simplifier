import React from 'react'

export default function IssuesRecommendationsSection({ analysis }) {
  const issues = Array.isArray(analysis?.potentialIssues) ? analysis.potentialIssues : []
  const recommendations = Array.isArray(analysis?.recommendations) ? analysis.recommendations : []

  return (
    <>
      {issues.length > 0 && (
        <section className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="text-yellow-600 mr-2">⚠️</span>
            Potential Issues
          </h2>
          <ul className="space-y-3">
            {issues.map((issue, index) => (
              <li key={index} className="flex items-start">
                <span className="w-6 h-6 bg-yellow-100 text-yellow-800 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-gray-700">{issue}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {recommendations.length > 0 && (
        <section className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="text-green-600 mr-2">💡</span>
            Recommendations
          </h2>
          <ul className="space-y-3">
            {recommendations.map((rec, index) => (
              <li key={index} className="flex items-start">
                <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-gray-700">{rec}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
