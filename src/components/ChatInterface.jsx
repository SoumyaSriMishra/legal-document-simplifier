import { useEffect, useRef, useState } from 'react'
import { SendHorizonal, Sparkles, User, Bot, MessageCircle } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function ChatInterface({
  documentContext = '',
  analysisData = null,
  chatHistory = [],
  sendMessage,
  isAnalyzing = false,
}) {
  const [message, setMessage] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory])

  const onSend = () => {
    if (!message.trim()) return
    if (typeof sendMessage === 'function') {
      sendMessage(message, { documentContext, analysisData })
    }
    setMessage('')
  }

  const EmptyHero = () => (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg mb-4">
        <MessageCircle className="h-8 w-8" />
      </div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Ask About Your Document</h2>
      <p className="text-sm text-gray-600 max-w-xl mb-6">
        Get direct, helpful answers grounded in your document. Try one of these:
      </p>

      <div className="w-full max-w-2xl space-y-3">
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            'Summarize key clauses',
            'List my rights and obligations',
            'Show important deadlines',
            'Identify red flags',
            'Draft a professional letter'
          ].map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => setMessage(suggestion)}
              className="px-3 py-2 bg-blue-50 text-blue-700 rounded-full text-xs hover:bg-blue-100 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="relative">
      <div className="min-h-[60vh] max-h-[65vh] overflow-y-auto rounded-2xl p-3 bg-gray-50 border border-gray-200">
        {chatHistory.length === 0 ? (
          <EmptyHero />
        ) : (
          <>
            {chatHistory.map((m, i) => (
              <div
                key={i}
                className={`mb-4 flex ${
                  m.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {m.role === 'assistant' && (
                  <div className="mr-2 mt-1">
                    <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-indigo-600" />
                    </div>
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                    m.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-md'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-md'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium opacity-80">
                      {m.role === 'user' ? 'You' : 'Legal Assistant'}
                    </span>
                    <span className="text-xs opacity-60">
                      {new Date(m.ts).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                </div>
                {m.role === 'user' && (
                  <div className="ml-2 mt-1">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  </div>
                )}
              </div>
            ))}
            {isAnalyzing && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </>
        )}
      </div>
      <div className="sticky bottom-0 mt-3">
        <div className="flex items-center gap-2 rounded-2xl border border-gray-300 bg-white px-2 py-1 shadow-sm">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSend()}
            placeholder="Ask about loan terms, deadlines, permits, or request a letter..."
            className="flex-1 rounded-xl px-3 py-2 text-gray-900 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={onSend}
            disabled={isAnalyzing}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 text-sm disabled:opacity-50 shadow hover:shadow-md active:scale-[0.99] transition"
          >
            <SendHorizonal className="h-4 w-4" /> Send
          </button>
        </div>
        <p className="mt-1 text-[11px] text-gray-600">
          AI may make mistakes. Verify important information.
        </p>
      </div>
    </div>
  )
}
