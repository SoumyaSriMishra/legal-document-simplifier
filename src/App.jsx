import { useEffect, useMemo, useState } from 'react'
import { Settings, FileText } from 'lucide-react'

import ApiKeyConfig from './components/ApiKeyConfig.jsx'
import FileUploader from './components/FileUploader.jsx'
import DocumentAnalysis from './components/DocumentAnalysis.jsx'
import ChatInterface from './components/ChatInterface.jsx'
import ExportOptions from './components/ExportOptions.jsx'

import useFileProcessor from './hooks/useFileProcessor.js'
import useAIAnalysis from './hooks/useAIAnalysis.js'

function App() {
	const [showApiConfig, setShowApiConfig] = useState(false)
	const [service, setService] = useState(import.meta.env.VITE_DEFAULT_AI_SERVICE || 'gemini')
	// Prefer env key so app works without runtime entry
	const envGemini = import.meta.env.VITE_GEMINI_API_KEY || ''
	const [apiKey, setApiKey] = useState(envGemini)
	const [error, setError] = useState('')
  const [activeRightTab, setActiveRightTab] = useState('analysis') // 'analysis' | 'chat'

	const { file, text, isProcessing, error: fileError, processFile, clearFile } = useFileProcessor()
	const { analysis, chatHistory, isAnalyzing, analyzeDocument, sendMessage, switchAIService, clearAnalysis } = useAIAnalysis(service, apiKey)

	useEffect(() => {
		// If no env key, fall back to localStorage
		if (!envGemini) {
			const saved = localStorage.getItem('lds_api_keys_v1')
			if (saved) {
				try {
					const parsed = JSON.parse(atob(saved))
					if (parsed?.[service]) {
						setApiKey(parsed[service])
					}
				} catch {
					// ignore
				}
			}
		}
	}, [service, envGemini])

	useEffect(() => {
		if (apiKey) {
			switchAIService(service, apiKey)
		}
	}, [service, apiKey, switchAIService])

	const handleSaveKey = (key, svc) => {
		try {
			const existing = localStorage.getItem('lds_api_keys_v1')
			const map = existing ? JSON.parse(atob(existing)) : {}
			map[svc] = key
			localStorage.setItem('lds_api_keys_v1', btoa(JSON.stringify(map)))
			setApiKey(key)
			setService(svc)
			setShowApiConfig(false)
			setError('')
		} catch (e) {
			setError('Failed to store API key locally')
		}
	}

	const canAnalyze = useMemo(() => !!text && !!apiKey, [text, apiKey])

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
			{/* Modern Gradient Header */}
			<header className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white">
				<div className="max-w-7xl mx-auto px-4 py-10">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-3xl sm:text-4xl font-bold mb-1 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent leading-tight pb-0.5">
								{import.meta.env.VITE_APP_NAME || 'Legal Document Simplifier'}
							</h1>
							<p className="text-blue-200 text-sm sm:text-base leading-relaxed">AI-powered legal analysis & risk assessment</p>
						</div>
						<div className="flex items-center space-x-3">
							<div className="bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
								<span className="text-green-300 text-xs font-medium">✓ Powered by Gemini 2.0</span>
							</div>
						</div>
					</div>
				</div>
			</header>

			<main className="max-w-7xl mx-auto px-4 pt-6 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
				<section className="lg:col-span-4 space-y-4">
					<div className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur p-4 shadow hover:shadow-lg transition-all">
						<FileUploader onFileUploaded={processFile} loading={isProcessing} error={fileError} onClear={clearFile} />
					</div>

					<div className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur p-4 shadow hover:shadow-lg transition-all">
						<div className="flex items-center justify-between mb-3">
							<h2 className="font-medium text-indigo-900">Analysis</h2>
							<div className="flex items-center gap-2">
								<button disabled={!canAnalyze || isAnalyzing} onClick={() => analyzeDocument(text)} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-4 py-2 text-sm disabled:opacity-50 shadow hover:shadow-md active:scale-[0.99] transition">
									<FileText className="h-4 w-4" /> Analyze
								</button>
								<button disabled={!analysis || !canAnalyze || isAnalyzing} onClick={() => analyzeDocument(text)} className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 text-indigo-700 bg-white px-3 py-2 text-sm disabled:opacity-50 hover:bg-indigo-50 transition">
									Refine
								</button>
							</div>
						</div>
						{!text && <p className="text-sm text-indigo-700/70">Upload a document to begin.</p>}
						{isAnalyzing && <p className="text-sm text-indigo-700/70">Analyzing with {service}...</p>}
					</div>

					{/* Export card moved to left column below Analysis */}
					<div className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur p-4 shadow hover:shadow-lg transition-all">
						<ExportOptions analysisData={analysis} documentInfo={file} />
					</div>
				</section>

				<section className="lg:col-span-8 space-y-4">
					{/* Right Pane Tabs: Analysis | Chat */}
					<div className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur shadow">
						<div className="flex items-center gap-2 border-b border-indigo-100 px-4 pt-3">
							<button
								className={`px-3 py-2 text-sm font-medium rounded-t-lg ${activeRightTab === 'analysis' ? 'text-indigo-900 border-b-2 border-indigo-500' : 'text-indigo-900/60 hover:text-indigo-900'}`}
								onClick={() => setActiveRightTab('analysis')}
							>
								Analysis
							</button>
							<button
								className={`px-3 py-2 text-sm font-medium rounded-t-lg ${activeRightTab === 'chat' ? 'text-indigo-900 border-b-2 border-sky-500' : 'text-indigo-900/60 hover:text-indigo-900'}`}
								onClick={() => setActiveRightTab('chat')}
							>
								Chat
							</button>
						</div>
						<div className="p-4">
							{activeRightTab === 'analysis' ? (
								<DocumentAnalysis analysisData={analysis} documentInfo={file} isAnalyzing={isAnalyzing} />
							) : (
								<ChatInterface
									documentContext={text}
									analysisData={analysis}
									chatHistory={chatHistory}
									sendMessage={sendMessage}
									isAnalyzing={isAnalyzing}
								/>
							)}
						</div>
					</div>

				</section>
			</main>

			{showApiConfig && (
				<ApiKeyConfig onApiKeySaved={handleSaveKey} currentService={service} error={error} onClose={() => setShowApiConfig(false)} />
			)}
		</div>
	)
}

export default App
