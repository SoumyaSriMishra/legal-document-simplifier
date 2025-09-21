// Shared helpers for analysis components

export function getRiskColor(level) {
  if (!level) return 'bg-gray-200 text-gray-800';
  const v = String(level).toLowerCase();
  if (v === 'unknown') return 'bg-gray-100 text-gray-800 border-gray-200';
  if (v === 'high' || v === 'critical') return 'bg-red-100 text-red-800 border-red-200';
  if (v === 'medium' || v === 'major') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
  if (v === 'low' || v === 'minor') return 'bg-green-100 text-green-800 border-green-200';
  return 'bg-blue-100 text-blue-800 border-blue-200';
}
