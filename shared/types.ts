import type { Book, ReadingStatus } from './bookSchema.js'

export {
  bookCollectionSchema,
  bookDraftSchema,
  bookSchema,
  getBookDraftFieldErrors,
  READING_STATUS_VALUES,
} from './bookSchema.js'

export type { Book, BookDraft, ReadingStatus } from './bookSchema.js'
export type StatusFilter = 'all' | ReadingStatus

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
