export interface ApiError {
  timestamp?: string
  status: number
  error: string
  fields?: Record<string, string>
}