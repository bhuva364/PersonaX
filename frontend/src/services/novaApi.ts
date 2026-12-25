const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
)
  .trim()
  .replace(/\/+$/, '')

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

async function responseError(response: Response): Promise<Error> {
  if (response.headers.get('content-type')?.includes('application/json')) {
    const body: unknown = await response.json()
    if (isRecord(body) && typeof body.detail === 'string') {
      return new Error(body.detail)
    }
  }

  return new Error(`The API request failed with status ${response.status}.`)
}

function readStreamEvent(
  event: string,
  onChunk: (content: string) => void,
): boolean {
  const data = event
    .split(/\r?\n/)
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).replace(/^ /, ''))
    .join('\n')

  if (!data) {
    return false
  }
  if (data === '[DONE]') {
    return true
  }

  let payload: unknown
  try {
    payload = JSON.parse(data)
  } catch {
    throw new Error('Nova returned an invalid streaming response.')
  }

  if (isRecord(payload) && typeof payload.error === 'string') {
    throw new Error(payload.error)
  }
  if (!isRecord(payload) || typeof payload.content !== 'string') {
    throw new Error('Nova returned an invalid streaming response.')
  }

  onChunk(payload.content)
  return false
}

export async function streamNovaReply(
  sessionId: string,
  question: string,
  onChunk: (content: string) => void,
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId, question }),
  })

  if (!response.ok) {
    throw await responseError(response)
  }
  if (!response.body) {
    throw new Error('The API did not provide a response stream.')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let receivedDone = false

  try {
    while (true) {
      const { done, value } = await reader.read()
      buffer += decoder.decode(value, { stream: !done })

      let boundary = /\r?\n\r?\n/.exec(buffer)
      while (boundary) {
        const event = buffer.slice(0, boundary.index)
        buffer = buffer.slice(boundary.index + boundary[0].length)
        if (readStreamEvent(event, onChunk)) {
          receivedDone = true
        }
        boundary = /\r?\n\r?\n/.exec(buffer)
      }

      if (done) {
        buffer += decoder.decode()
        break
      }
    }

    if (buffer.trim() && readStreamEvent(buffer, onChunk)) {
      receivedDone = true
    }
  } finally {
    reader.releaseLock()
  }

  if (!receivedDone) {
    throw new Error('Nova’s response stream ended unexpectedly.')
  }
}

export async function clearNovaSession(sessionId: string): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/chat/${encodeURIComponent(sessionId)}`,
    { method: 'DELETE' },
  )

  if (response.status === 404) {
    return
  }
  if (!response.ok) {
    throw await responseError(response)
  }

  const body: unknown = await response.json()
  if (!isRecord(body) || typeof body.message !== 'string') {
    throw new Error('The API returned an invalid clear-chat response.')
  }
}
