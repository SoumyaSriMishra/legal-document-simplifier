import React from 'react'
import { DollarSign, TrendingUp, PieChart, ArrowDownUp, Calculator } from 'lucide-react'
import { formatCurrency } from '../../utils/currencyUtils'

export default function FinancialImpactAnalysis({ analysis }) {
  const fi = analysis?.financialImpact || { upfrontCosts: [], ongoingCosts: [], totalUpfront: 0, totalMonthly: 0, hiddenCosts: [] }
  const upfront = Array.isArray(fi.upfrontCosts) ? fi.upfrontCosts : []
  const ongoing = Array.isArray(fi.ongoingCosts) ? fi.ongoingCosts : []
  const hidden = Array.isArray(fi.hiddenCosts) ? fi.hiddenCosts : []

  const currency = analysis?.financialAmounts?.currency || 'INR'
  const fmt = (n) => formatCurrency(n, currency)

  return (
    <section className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center">
          <DollarSign className="h-5 w-5 text-green-600 mr-2" />
          Financial Impact Analysis
        </h2>
        <span className="text-xs text-gray-500">Currency: {currency}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-200 flex items-center">
            <PieChart className="h-4 w-4 text-gray-700 mr-2" />
            <h3 className="text-base font-semibold">Upfront Costs</h3>
          </div>
          <div className="p-4">
            {upfront.length > 0 ? (
              <table className="w-full text-sm">
                <tbody>
                  {upfront.map((cost, index) => (
                    <tr key={index} className={`border-b last:border-b-0 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="py-1.5 pr-2 text-gray-700">{cost.item}</td>
                      <td className="py-1.5 pl-2 text-right font-medium">{fmt(cost.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-gray-500 italic text-sm">No upfront costs identified</div>
            )}
            <div className="mt-3 flex justify-between items-center pt-3 border-t">
              <span className="text-sm font-medium text-gray-700">Total Upfront</span>
              <span className="text-sm font-semibold rounded-full bg-gray-50 px-3 py-1">{fmt(fi.totalUpfront)}</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-200 flex items-center">
            <ArrowDownUp className="h-4 w-4 text-gray-700 mr-2" />
            <h3 className="text-base font-semibold">Ongoing Obligations</h3>
          </div>
          <div className="p-4">
            {ongoing.length > 0 ? (
              <table className="w-full text-sm">
                <tbody>
                  {ongoing.map((cost, index) => (
                    <tr key={index} className={`border-b last:border-b-0 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="py-1.5 pr-2 text-gray-700">{cost.item}</td>
                      <td className="py-1.5 pl-2 text-right font-medium">{fmt(cost.amount)}/month</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-gray-500 italic text-sm">No ongoing costs identified</div>
            )}
            <div className="mt-3 flex justify-between items-center pt-3 border-t">
              <span className="text-sm font-medium text-gray-700">Monthly Total</span>
              <span className="text-sm font-semibold rounded-full bg-gray-50 px-3 py-1">{fmt(fi.totalMonthly)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Potential Hidden Costs</h3>
        <ul className="space-y-1 text-sm">
          {hidden.length > 0 ? (
            hidden.map((cost, index) => (
              <li key={index} className="flex items-start">
                <span className="text-yellow-600 mr-2">•</span>
                <span>{cost}</span>
              </li>
            ))
          ) : (
            <li className="text-sm text-gray-600">—</li>
          )}
        </ul>
      </div>

      {/* Deep Dive Financials */}
      {analysis?.financialDeepDive && (
        <div className="mt-8 space-y-6">
          {/* Cost Breakdown */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 flex items-center"><Calculator className="h-4 w-4 text-gray-700 mr-2" /><h3 className="text-base font-semibold">Comprehensive Cost Breakdown</h3></div>
            <div className="p-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="py-2 pr-2">Item</th>
                    <th className="py-2 pl-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {(analysis.financialDeepDive.costBreakdown || []).map((row, i) => (
                    <tr key={i} className={`border-b last:border-b-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="py-1.5 pr-2 text-gray-700">{row.item}</td>
                      <td className="py-1.5 pl-2 text-right font-medium">{fmt(row.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Operational Costs */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="text-base font-semibold mb-3 flex items-center"><TrendingUp className="h-4 w-4 text-gray-700 mr-2" />Operational Financials (Monthly)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Salaries</h4>
                <ul className="text-sm space-y-1">
                  {(analysis.financialDeepDive.operationalCosts?.salaries || []).map((s, i) => (
                    <li key={i} className="flex justify-between"><span>{s.role}</span><span>{fmt(s.monthly)}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Utilities</h4>
                <ul className="text-sm space-y-1">
                  {(analysis.financialDeepDive.operationalCosts?.utilities || []).map((u, i) => (
                    <li key={i} className="flex justify-between"><span>{u.type}</span><span>{fmt(u.monthly)}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Raw Materials</h4>
                <ul className="text-sm space-y-1">
                  {(analysis.financialDeepDive.operationalCosts?.rawMaterials || []).map((r, i) => (
                    <li key={i} className="flex justify-between"><span>{r.name}</span><span>{fmt(r.monthly)}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Logistics & Insurance</h4>
                <ul className="text-sm space-y-1">
                  {(analysis.financialDeepDive.operationalCosts?.logistics || []).map((l, i) => (
                    <li key={i} className="flex justify-between"><span>{l.name}</span><span>{fmt(l.monthly)}</span></li>
                  ))}
                  {(analysis.financialDeepDive.operationalCosts?.insurance || []).map((ins, i) => (
                    <li key={i} className="flex justify-between"><span>{ins.name}</span><span>{fmt(ins.monthly)}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Revenue Projections */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 flex items-center"><TrendingUp className="h-4 w-4 text-gray-700 mr-2" /><h3 className="text-base font-semibold">Revenue Projections</h3></div>
            <div className="p-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="py-2 pr-2">Period</th>
                    <th className="py-2 pl-2 text-right">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {(analysis.financialDeepDive.revenueProjections || []).map((rev, i) => (
                    <tr key={i} className={`border-b last:border-b-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="py-1.5 pr-2">{rev.period}</td>
                      <td className="py-1.5 pl-2 text-right font-medium">{fmt(rev.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cash Flow */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="text-base font-semibold mb-3">Cash Flow</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Inflows</h4>
                <ul className="text-sm space-y-1">
                  {(analysis.financialDeepDive.cashFlow?.monthlyInflows || []).map((c, i) => (
                    <li key={i} className="flex justify-between"><span>{c.month}</span><span>{fmt(c.amount)}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Outflows</h4>
                <ul className="text-sm space-y-1">
                  {(analysis.financialDeepDive.cashFlow?.monthlyOutflows || []).map((c, i) => (
                    <li key={i} className="flex justify-between"><span>{c.month}</span><span>{fmt(c.amount)}</span></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-700">
              <div>Peak Funding Requirement: <span className="font-medium">{fmt(analysis.financialDeepDive.cashFlow?.peakFundingRequirement)}</span></div>
              {analysis.financialDeepDive.cashFlow?.dscr != null && (
                <div>DSCR: <span className="font-medium">{Number(analysis.financialDeepDive.cashFlow?.dscr).toFixed(2)}</span></div>
              )}
            </div>
          </div>

          {/* Break-even & Ratios */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="text-base font-semibold mb-3">Break-even & Financial Ratios</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <div>Break-even Units / Month: <span className="font-medium">{analysis.financialDeepDive.breakEven?.unitsPerMonth ?? '—'}</span></div>
                <div>Months to Break-even: <span className="font-medium">{analysis.financialDeepDive.breakEven?.monthsToBreakEven ?? '—'}</span></div>
              </div>
              <div>
                <div>ROI: <span className="font-medium">{analysis.financialDeepDive.financialRatios?.roi ?? '—'}%</span></div>
                <div>IRR: <span className="font-medium">{analysis.financialDeepDive.financialRatios?.irr ?? '—'}%</span></div>
                <div>NPV: <span className="font-medium">{fmt(analysis.financialDeepDive.financialRatios?.npv)}</span></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
