import { API_BASE_URL, isRecord, responseError } from './apiClient'

export type MatchAnalysis = {
  match_score: number
  matching_skills: string[]
  missing_skills: string[]
  recommendation: string
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((item: unknown) => typeof item === 'string')
  )
}

function isMatchAnalysis(value: unknown): value is MatchAnalysis {
  return (
    isRecord(value) &&
    typeof value.match_score === 'number' &&
    Number.isInteger(value.match_score) &&
    value.match_score >= 0 &&
    value.match_score <= 100 &&
    isStringArray(value.matching_skills) &&
    isStringArray(value.missing_skills) &&
    typeof value.recommendation === 'string'
  )
}

export async function analyzeJobMatch(
  jobDescription: string,
): Promise<MatchAnalysis> {
  const response = await fetch(`${API_BASE_URL}/match`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ job_description: jobDescription }),
  })

  if (!response.ok) {
    throw await responseError(response)
  }

  let result: unknown
  try {
    result = await response.json()
  } catch {
    throw new Error('The API returned an invalid match analysis.')
  }
  if (!isMatchAnalysis(result)) {
    throw new Error('The API returned an invalid match analysis.')
  }

  return result
}
