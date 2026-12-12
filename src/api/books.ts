import type { ApiErrorResponse, Book, BookDraft, BookListResponse } from '../types/Book'
import { buildApiUrl } from './config'

export class ApiError extends Error {
  readonly status: number
  readonly details?: Record<string, string>

  constructor(message: string, status: number, details?: Record<string, string>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(buildApiUrl(path), {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json', ...options.headers } : options.headers,
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({ error: 'Не удалось прочитать ответ сервера' })) as ApiErrorResponse
    throw new ApiError(body.error || 'Ошибка запроса', response.status, body.details)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const createBook = (draft: BookDraft) => apiRequest<Book>('/books', { method: 'POST', body: JSON.stringify(draft) })
export const updateBook = (id: string, draft: BookDraft) => apiRequest<Book>(`/books/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(draft) })
export const deleteBook = (id: string) => apiRequest<void>(`/books/${encodeURIComponent(id)}`, { method: 'DELETE' })
export type { BookListResponse }
