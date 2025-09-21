import React from 'react'

export default function KeyTermsSection({ analysis }) {
  const keyTerms = Array.isArray(analysis?.keyTerms) ? analysis.keyTerms : []
  if (keyTerms.length === 0) return null

  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Key Terms</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {keyTerms.map((term, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">
              {term.term}
              {term.amount && (
                <span className="ml-2 text-blue-600 font-normal">{term.amount}</span>
              )}
            </h3>
            <p className="text-sm text-gray-600">
              {term.definition || term.userFriendly || term.explanation}
            </p>
            {term.location && (
              <p className="text-xs text-gray-500 mt-1">Found in: {term.location}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
