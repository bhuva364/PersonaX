export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
)
  .trim()
  .replace(/\/+$/, '')

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export async function responseError(response: Response): Promise<Error> {
  if (response.headers.get('content-type')?.includes('application/json')) {
    const body: unknown = await response.json()
    if (isRecord(body) && typeof body.detail === 'string') {
      return new Error(body.detail)
    }
  }

  return new Error(`The API request failed with status ${response.status}.`)
}
