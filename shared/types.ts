export const READING_STATUS_VALUES = ['planned', 'reading', 'finished'] as const

export type ReadingStatus = (typeof READING_STATUS_VALUES)[number]
export type StatusFilter = 'all' | ReadingStatus

export interface Book {
  id: string
  title: string
  author: string
  genre: string
  year: number
  status: ReadingStatus
  createdAt: string
}

export type BookDraft = Omit<Book, 'id' | 'createdAt'>

export interface BookListResponse {
  items: Book[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiErrorResponse {
  error: string
  details?: Record<string, string>
}
