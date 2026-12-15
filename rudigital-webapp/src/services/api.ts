
const API_BASE_URL = '/api/v1'

interface ApiErrorResponse {
  error?: string
  message?: string
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options.headers,
    },
  })

  // Respostas sem conteúdo, como HTTP 204
  if (response.status === 204) {
    return undefined as T
  }

  const contentType = response.headers.get('content-type')

  const data = contentType?.includes('application/json')
    ? await response.json()
    : await response.text()

  if (!response.ok) {
    const errorData = data as ApiErrorResponse

    throw new Error(
      errorData?.message ||
      errorData?.error ||
      `Erro na requisição: ${response.status}`,
    )
  }

  return data as T
}
