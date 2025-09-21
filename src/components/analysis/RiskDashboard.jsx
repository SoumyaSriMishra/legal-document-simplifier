import React from 'react'
import { AlertTriangle, DollarSign, Scale, LogOut } from 'lucide-react'
import { getRiskColor } from './utils'

export default function RiskDashboard({ analysis }) {
  const overall = analysis?.overallRisk || { score: 0, level: 'Unknown', reasoning: '' }
  const financial = analysis?.financialRisk || { score: 0, description: 'Not analyzed' }
  const legal = analysis?.legalRisk || { score: 0, description: 'Not analyzed' }
  const termination = analysis?.termination || { score: 0, description: 'Not analyzed' }

  const pill = (level) => `mt-2 px-3 py-1 rounded-full text-xs ${getRiskColor(level || 'unknown')}`

  const cards = [
    { label: 'Overall Risk', score: Number(overall.score) || 0, level: overall.level || 'Unknown', color: 'from-red-500 to-pink-500', Icon: AlertTriangle },
    { label: 'Financial Risk', score: Number(financial.score) || 0, level: financial.level || '', color: 'from-yellow-500 to-orange-500', Icon: DollarSign, desc: financial.description },
    { label: 'Legal Risk', score: Number(legal.score) || 0, level: legal.level || '', color: 'from-blue-500 to-cyan-500', Icon: Scale, desc: legal.description },
    { label: 'Exit Difficulty', score: Number(termination.score) || 0, level: termination.level || '', color: 'from-purple-500 to-indigo-500', Icon: LogOut, desc: termination.description },
  ]

  return (
    <section className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Risk Assessment</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((r, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <r.Icon className={`h-7 w-7 text-gray-700`} />
              <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${r.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                {r.score}
              </div>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">{r.label}</h3>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div className={`h-2 rounded-full bg-gradient-to-r ${r.color}`} style={{ width: `${Math.min(100, Math.max(0, r.score * 10))}%` }} />
            </div>
            <div className="text-xs text-gray-600 flex items-center justify-between">
              <span>{r.level || 'Unknown'}</span>
              <span>{r.score}/10</span>
            </div>
            {r.desc && (
              <div className="text-xs text-gray-500 mt-2">{r.desc}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
