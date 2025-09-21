import React from 'react'

export default function SimplifiedClausesSection({ analysis }) {
  const clauses = Array.isArray(analysis?.simplifiedClauses) ? analysis.simplifiedClauses : []

  if (!clauses.length) {
    return (
      <section className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-indigo-900">Simplified Clauses</h2>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">⚠️ No Complex Clauses Found</span>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-blue-800 text-sm">
            This document appears to use relatively simple language or no complex legal clauses were identified for simplification.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-indigo-900 mb-4">Simplified Clauses</h2>
      <div className="space-y-4">
        {clauses.map((clause, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="mb-3">
              {clause.section && (
                <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                  {clause.section}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-red-700 mb-2">Original Legal Language:</h4>
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500 text-sm italic">
                  "{clause.original}"
                </div>
              </div>
              <div>
                <h4 className="font-medium text-green-700 mb-2">Plain English Translation:</h4>
                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500 text-sm">
                  {clause.simplified}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
