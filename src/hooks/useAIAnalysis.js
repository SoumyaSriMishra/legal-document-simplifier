import { useCallback, useRef, useState } from 'react'
import { createService } from '../utils/aiService.js'

export default function useAIAnalysis(initialService = null, initialKey = '') {
  const [serviceName, setServiceName] = useState(initialService)
  const [apiKey, setApiKey] = useState(initialKey)
  const serviceRef = useRef(null)
  const [analysis, setAnalysis] = useState(null)
  const [chatHistory, setChatHistory] = useState([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const switchAIService = useCallback((name, key) => {
    setServiceName(name)
    setApiKey(key)
    serviceRef.current = createService(name, key)
  }, [])

  const clearAnalysis = useCallback(() => {
    setAnalysis(null)
    setChatHistory([])
  }, [])

  const analyzeDocument = useCallback(async (text) => {
    if (!serviceRef.current) throw new Error('AI service not configured')
    setIsAnalyzing(true)
    try {
      const result = await serviceRef.current.analyzeDocument(text)
      if (!result) throw new Error('Invalid response')
      setAnalysis(result)
      return result
    } catch (e) {
      console.error('Error in analyzeDocument:', e)
      throw e
    } finally {
      setIsAnalyzing(false)
    }
  }, [])

  const sendMessage = useCallback(async (message, context = {}) => {
    const userEntry = { role: 'user', content: message, ts: Date.now() }
    setChatHistory(prev => [...prev, userEntry])

    if (!serviceRef.current) {
      setChatHistory(prev => [
        ...prev,
        {
          role: 'system',
          content:
            '⚠️ Please configure your AI API key in the settings to get responses.',
          ts: Date.now(),
        },
      ])
      return
    }

    setIsAnalyzing(true)
    try {
      const reply = await serviceRef.current.chatWithDocument(message, {
        documentContext: context.documentContext || '',
        analysisData: context.analysisData || {},
        documentType: context.analysisData?.documentType || 'document',
      })

      // format markdown properly
      let formattedReply = reply
      if (typeof reply === 'string') {
        formattedReply = reply.replace(/\n\s*\n/g, '\n\n')
      }

      setChatHistory(prev => [
        ...prev,
        {
          role: 'assistant',
          content: formattedReply,
          ts: Date.now(),
        },
      ])
    } catch (error) {
      console.error('Error in sendMessage:', error)
      setChatHistory(prev => [
        ...prev,
        {
          role: 'system',
          content: `❌ Error: ${error.message || 'Failed to get response from AI service'}`,
          ts: Date.now(),
        },
      ])
    } finally {
      setIsAnalyzing(false)
    }
  }, [])

  return {
    analysis,
    chatHistory,
    isAnalyzing,
    sendMessage,
    analyzeDocument,
    switchAIService,
    clearAnalysis,
  }
}
