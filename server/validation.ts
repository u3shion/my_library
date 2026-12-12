import { READING_STATUS_VALUES, type BookDraft, type ReadingStatus } from '../shared/types.js'

const statuses = new Set<ReadingStatus>(READING_STATUS_VALUES)

export interface ValidationResult {
  value?: BookDraft
  errors: Record<string, string>
}

export function validateBookDraft(input: unknown): ValidationResult {
  const errors: Record<string, string> = {}
  if (!input || typeof input !== 'object') return { errors: { body: 'Ожидался JSON-объект' } }

  const data = input as Record<string, unknown>
  const title = typeof data.title === 'string' ? data.title.trim() : ''
  const author = typeof data.author === 'string' ? data.author.trim() : ''
  const genre = typeof data.genre === 'string' ? data.genre.trim() : ''
  const year = typeof data.year === 'number' ? data.year : Number.NaN
  const status = data.status as ReadingStatus

  if (!title) errors.title = 'Название обязательно'
  if (!author) errors.author = 'Автор обязателен'
  if (!genre) errors.genre = 'Жанр обязателен'
  if (!Number.isInteger(year) || year < 0 || year > new Date().getFullYear()) errors.year = 'Некорректный год издания'
  if (!statuses.has(status)) errors.status = 'Некорректный статус чтения'

  if (Object.keys(errors).length > 0) return { errors }
  return { value: { title, author, genre, year, status }, errors }
}
