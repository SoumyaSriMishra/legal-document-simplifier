import React from 'react'

export default function RightsObligationsSection({ analysis }) {
  const rights = analysis?.rightsObligations?.yourRights || []
  const obligations = analysis?.rightsObligations?.yourObligations || []

  if (rights.length === 0 && obligations.length === 0) return null

  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Your Rights & Obligations</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Your Rights */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-green-700 flex items-center">
            <span className="mr-2">✓</span>
            Your Rights
          </h3>
          <div className="space-y-3">
            {rights.map((right, index) => (
              <div key={index} className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                <h4 className="font-medium text-green-800 mb-2">{right.title}</h4>
                <p className="text-sm text-green-700">{right.description}</p>
                {right.legalBasis && (
                  <p className="text-xs text-green-600 mt-2">
                    <strong>Legal basis:</strong> {right.legalBasis}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Your Obligations */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-red-700 flex items-center">
            <span className="mr-2">⚠️</span>
            Your Obligations
          </h3>
          <div className="space-y-3">
            {obligations.map((obligation, index) => (
              <div key={index} className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-medium text-red-800 mb-2">{obligation.title}</h4>
                <p className="text-sm text-red-700">{obligation.description}</p>
                {obligation.consequences && (
                  <p className="text-xs text-red-600 mt-2">
                    <strong>If violated:</strong> {obligation.consequences}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
