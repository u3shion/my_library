import type { ReadingStatus } from '../../shared/types'

export type {
  ApiErrorResponse,
  Book,
  BookDraft,
  BookListResponse,
  ReadingStatus,
  StatusFilter,
} from '../../shared/types'

export { bookDraftSchema, getBookDraftFieldErrors, READING_STATUS_VALUES } from '../../shared/types'

export const READING_STATUSES = [
  { value: 'planned', label: 'В планах' },
  { value: 'reading', label: 'Читаю сейчас' },
  { value: 'finished', label: 'Прочитано' },
] as const satisfies readonly { value: ReadingStatus; label: string }[]

export function getReadingStatusLabel(status: ReadingStatus): string {
  return READING_STATUSES.find((item) => item.value === status)?.label ?? status
}
