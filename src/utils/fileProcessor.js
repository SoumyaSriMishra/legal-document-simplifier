import { read as readDocx } from 'mammoth'
import * as pdfjsLib from 'pdfjs-dist'

// Use module worker with Vite to avoid network fetch failures
pdfjsLib.GlobalWorkerOptions.workerPort = new Worker(
	new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url),
	{ type: 'module' }
)

export async function extractTextFromPDF(file) {
	const arrayBuffer = await file.arrayBuffer()
	const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
	let text = ''
	for (let i = 1; i <= pdf.numPages; i++) {
		const page = await pdf.getPage(i)
		const content = await page.getTextContent()
		text += content.items.map(it => ('str' in it ? it.str : '')).join(' ') + '\n'
	}
	return sanitizeText(text)
}

export async function extractTextFromWord(file) {
	const arrayBuffer = await file.arrayBuffer()
	const result = await readDocx({ arrayBuffer })
	return sanitizeText(result.value || '')
}

export async function extractTextFromText(file) {
	const text = await file.text()
	return sanitizeText(text)
}

export function validateFileType(file) {
	const raw = import.meta.env.VITE_SUPPORTED_FORMATS || '.pdf,.txt,.docx'
	const allowed = raw.split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''))
	const ext = '.' + file.name.split('.').pop().toLowerCase()
	return allowed.includes(ext)
}

export function validateFileSize(file, maxSizeBytes) {
	return file.size <= maxSizeBytes
}

export function sanitizeText(text) {
	return text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ').replace(/\s+/g, ' ').trim()
}

export default async function processFileToText(file) {
	const name = file.name.toLowerCase()
	if (name.endsWith('.pdf')) return extractTextFromPDF(file)
	if (name.endsWith('.docx')) return extractTextFromWord(file)
	if (name.endsWith('.txt')) return extractTextFromText(file)
	throw new Error('Unsupported file type')
}
