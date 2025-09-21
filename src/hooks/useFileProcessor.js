import { useCallback, useState } from 'react'
import processFileToText from '../utils/fileProcessor.js'

export default function useFileProcessor() {
	const [file, setFile] = useState(null)
	const [text, setText] = useState('')
	const [isProcessing, setIsProcessing] = useState(false)
	const [error, setError] = useState('')

	const processFile = useCallback(async (selected) => {
		try {
			setIsProcessing(true)
			setError('')
			setFile(selected)
			const t = await processFileToText(selected)
			setText(t)
		} catch (e) {
			setError(e?.message || 'File processing error')
		} finally {
			setIsProcessing(false)
		}
	}, [])

	const clearFile = useCallback(() => {
		setFile(null)
		setText('')
		setError('')
	}, [])

	return { file, text, isProcessing, error, processFile, clearFile }
}
