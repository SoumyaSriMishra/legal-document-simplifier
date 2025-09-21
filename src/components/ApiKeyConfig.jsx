import { useEffect, useState } from 'react'
import { KeyRound, ShieldCheck, X } from 'lucide-react'

export default function ApiKeyConfig({ onApiKeySaved, currentService = 'gemini', error = '', onClose }) {
	const [service, setService] = useState(currentService)
	const [apiKey, setApiKey] = useState('')
	const [status, setStatus] = useState('')

	useEffect(() => {
		setService(currentService)
	}, [currentService])

	const save = () => {
		if (!apiKey) return
		onApiKeySaved(apiKey, service)
		setStatus('Saved')
	}

	return (
		<div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 p-4">
			<div className="w-full max-w-lg rounded-lg bg-white shadow">
				<div className="flex items-center justify-between border-b px-4 py-3">
					<h3 className="font-semibold">Configure AI Service</h3>
					<button className="p-1" onClick={onClose}><X className="h-5 w-5" /></button>
				</div>
				<div className="p-4 space-y-4">
					<div>
						<label className="block text-sm font-medium mb-1">Service</label>
						<select value={service} onChange={(e) => setService(e.target.value)} className="w-full rounded-md border px-3 py-2">
							<option value="gemini">Google Gemini</option>
							<option value="claude">Anthropic Claude (scaffold)</option>
						</select>
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">API Key</label>
						<div className="relative">
							<input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder={service === 'gemini' ? 'Enter Gemini API key' : 'Enter Claude API key'} className="w-full rounded-md border px-3 py-2 pr-10" />
							<KeyRound className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
						</div>
						<p className="text-xs text-gray-500 mt-1">Keys are stored locally in your browser and never sent until used.</p>
					</div>
					{error && <div className="text-sm text-red-600">{error}</div>}
					{status && <div className="text-sm text-green-600 flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> {status}</div>}
				</div>
				<div className="border-t px-4 py-3 flex items-center justify-end gap-2">
					<button onClick={onClose} className="rounded-md border px-3 py-2 text-sm">Close</button>
					<button onClick={save} className="rounded-md bg-blue-600 text-white px-3 py-2 text-sm disabled:opacity-50" disabled={!apiKey}>Save</button>
				</div>
			</div>
		</div>
	)
}
