import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import ReactMarkdown from 'react-markdown'
import { candidate } from '../data/portfolio'
import { clearNovaSession, streamNovaReply } from '../services/novaApi'
import { Panel } from './Panel'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'

const MAX_QUESTION_LENGTH = 2000

type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

function messageFromError(error: unknown): string {
  if (error instanceof TypeError) {
    return 'Could not reach the PersonaX API. Check that the backend is running and the API URL is correct.'
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'Nova could not complete the request.'
}

export function AssistantPreview() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sessionId, setSessionId] = useState(() => crypto.randomUUID())
  const [draft, setDraft] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isClearing, setIsClearing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const sendLock = useRef(false)
  const conversationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const conversation = conversationRef.current
    if (conversation) {
      conversation.scrollTop = conversation.scrollHeight
    }
  }, [messages, isSending])

  async function sendQuestion() {
    const question = draft.trim()
    if (!question || sendLock.current || isClearing) {
      return
    }

    sendLock.current = true
    setIsSending(true)
    setError(null)
    setDraft('')

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: question,
    }
    const assistantId = crypto.randomUUID()
    setMessages((current) => [
      ...current,
      userMessage,
      { id: assistantId, role: 'assistant', content: '' },
    ])

    let answer = ''
    try {
      await streamNovaReply(sessionId, question, (chunk) => {
        answer += chunk
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId
              ? { ...message, content: answer }
              : message,
          ),
        )
      })
      if (!answer.trim()) {
        throw new Error('Nova returned an empty response.')
      }
    } catch (requestError) {
      setMessages((current) =>
        current.filter(
          (message) => message.id !== assistantId || message.content.length > 0,
        ),
      )
      setError(messageFromError(requestError))
    } finally {
      sendLock.current = false
      setIsSending(false)
    }
  }

  async function clearChat() {
    if (sendLock.current || isClearing) {
      return
    }

    const previousSessionId = sessionId
    const hadMessages = messages.length > 0
    setMessages([])
    setDraft('')
    setError(null)
    setSessionId(crypto.randomUUID())

    if (!hadMessages) {
      return
    }

    setIsClearing(true)
    try {
      await clearNovaSession(previousSessionId)
    } catch (clearError) {
      setError(
        `This chat was cleared in the browser, but the backend could not confirm deletion of the previous session. ${messageFromError(clearError)}`,
      )
    } finally {
      setIsClearing(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendQuestion()
  }

  return (
    <section
      className="portfolio-section assistant-section"
      id="assistant"
      aria-labelledby="assistant-title"
    >
      <SectionHeading
        number="04 / AI ASSISTANT"
        eyebrow="NOVA"
        title={`Ask Nova about ${candidate.name}.`}
        titleId="assistant-title"
        description="Ask profile-grounded questions and get streamed answers from Nova, with follow-ups kept in the same session."
      />

      <Panel className="assistant-panel">
        <div className="assistant-panel__header">
          <div className="assistant-identity">
            <span className="assistant-identity__mark" aria-hidden="true">
              N
            </span>
            <span>
              <strong>Nova</strong>
              <small>PersonaX AI assistant</small>
            </span>
          </div>
          <div className="assistant-panel__actions">
            <StatusBadge>Streaming enabled</StatusBadge>
            <button
              className="clear-chat-button"
              type="button"
              onClick={() => void clearChat()}
              disabled={isSending || isClearing}
            >
              {isClearing ? 'Clearing…' : 'Clear chat'}
            </button>
          </div>
        </div>

        <div
          className="assistant-panel__conversation"
          ref={conversationRef}
          role="log"
          aria-label="Conversation with Nova"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.length === 0 ? (
            <div className="assistant-message assistant-message--welcome">
              <span className="assistant-message__avatar" aria-hidden="true">
                N
              </span>
              <div>
                <p className="assistant-message__label">NOVA / WELCOME</p>
                <p>
                  Hi, I’m Nova, PersonaX’s AI assistant. Ask me about Raj’s
                  projects, education, or current focus.
                </p>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <article
                className={`assistant-message assistant-message--${message.role}`}
                key={message.id}
              >
                {message.role === 'assistant' && (
                  <span
                    className="assistant-message__avatar"
                    aria-hidden="true"
                  >
                    N
                  </span>
                )}
                <div className="assistant-message__body">
                  <p className="assistant-message__label">
                    {message.role === 'assistant' ? 'NOVA' : 'YOU'}
                  </p>
                  {message.role === 'assistant' && message.content ? (
                    <div className="chat-markdown">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>
                  ) : message.role === 'assistant' && isSending ? (
                    <span className="typing-indicator" aria-label="Nova is typing">
                      <span />
                      <span />
                      <span />
                    </span>
                  ) : (
                    <p className="assistant-message__text">{message.content}</p>
                  )}
                </div>
              </article>
            ))
          )}
        </div>

        {error && (
          <p className="assistant-panel__error" role="alert">
            {error}
          </p>
        )}

        <form className="assistant-composer" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="nova-message">
            Message Nova
          </label>
          <textarea
            id="nova-message"
            rows={1}
            maxLength={MAX_QUESTION_LENGTH}
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault()
                event.currentTarget.form?.requestSubmit()
              }
            }}
            placeholder="Ask Nova about Raj’s profile..."
            aria-describedby="nova-composer-help"
            disabled={isSending || isClearing}
          />
          <div className="assistant-composer__controls">
            <span id="nova-composer-help">
              Enter to send · Shift+Enter for a new line
            </span>
            <button
              type="submit"
              className="send-button"
              disabled={!draft.trim() || isSending || isClearing}
            >
              {isSending ? 'Sending…' : 'Send'}
            </button>
          </div>
        </form>
      </Panel>
    </section>
  )
}
