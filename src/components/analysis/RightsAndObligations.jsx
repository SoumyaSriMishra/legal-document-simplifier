import React from 'react'

export default function RightsAndObligations({ analysis }) {
  const ro = analysis?.rightsObligations || {}
  const rights = Array.isArray(ro.yourRights) ? ro.yourRights : []
  const obligations = Array.isArray(ro.yourObligations) ? ro.yourObligations : []
  if (!rights.length && !obligations.length) return null
  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-indigo-900 mb-4">Your Rights & Obligations</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4 text-green-700">✓ Your Rights</h3>
          <div className="space-y-3">
            {rights.map((right, index) => (
              <div key={index} className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                <h4 className="font-medium text-green-800">{right.title}</h4>
                <p className="text-sm text-green-700 mt-1">{right.description}</p>
                {right.legalBasis && (
                  <p className="text-xs text-green-600 mt-1">Legal basis: {right.legalBasis}</p>
                )}
              </div>
            ))}
            {rights.length === 0 && <div className="text-sm text-gray-600">—</div>}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4 text-red-700">⚠️ Your Obligations</h3>
          <div className="space-y-3">
            {obligations.map((obligation, index) => (
              <div key={index} className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                <h4 className="font-medium text-red-800">{obligation.title}</h4>
                <p className="text-sm text-red-700 mt-1">{obligation.description}</p>
                {obligation.consequences && (
                  <p className="text-xs text-red-600 mt-1"><strong>If violated:</strong> {obligation.consequences}</p>
                )}
              </div>
            ))}
            {obligations.length === 0 && <div className="text-sm text-gray-600">—</div>}
          </div>
        </div>
      </div>
    </section>
  )
}
