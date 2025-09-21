import { useCallback, useRef, useState } from 'react'
import { UploadCloud, Trash2 } from 'lucide-react'
import { validateFileSize, validateFileType } from '../utils/fileProcessor.js'

export default function FileUploader({ onFileUploaded, loading, error, onClear }) {
	const [dragOver, setDragOver] = useState(false)
	const inputRef = useRef(null)

	const handleFiles = useCallback(async (files) => {
		const file = files?.[0]
		if (!file) return
		if (!validateFileType(file)) {
			alert('File format not supported')
			return
		}
		if (!validateFileSize(file, Number(import.meta.env.VITE_MAX_FILE_SIZE) || 10485760)) {
			alert('Document too large to process')
			return
		}
		onFileUploaded(file)
	}, [onFileUploaded])

	return (
		<div>
			<div className="flex items-center justify-between mb-3">
				<h2 className="font-medium text-indigo-900">Upload Document</h2>
				{onClear && (
					<button onClick={onClear} className="inline-flex items-center gap-2 text-sm text-red-600 hover:text-red-700">
						<Trash2 className="h-4 w-4" /> Clear
					</button>
				)}
			</div>
			<div
				className={`rounded-2xl border-2 border-dashed p-6 text-center transition ${dragOver ? 'border-sky-400 bg-sky-50' : 'border-indigo-200 hover:border-indigo-300'}`}
				onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
				onDragLeave={() => setDragOver(false)}
				onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files) }}
			>
				<UploadCloud className="mx-auto h-10 w-10 text-indigo-400" />
				<p className="mt-2 text-sm text-indigo-900/80">Drag & drop PDF, TXT, or DOCX here</p>
				<p className="text-xs text-indigo-900/60">Max size: 10MB</p>
				<div className="mt-3">
					<input ref={inputRef} type="file" accept={import.meta.env.VITE_SUPPORTED_FORMATS || '.pdf,.txt,.docx'} className="hidden" onChange={(e) => handleFiles(e.target.files)} />
					<button onClick={() => inputRef.current?.click()} className="rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-4 py-2 text-sm shadow hover:shadow-md active:scale-[0.99] transition" disabled={loading}>
						Choose File
					</button>
				</div>
				{error && <p className="mt-2 text-sm text-red-600">{error}</p>}
			</div>
		</div>
	)
}
