import { bookDraftSchema, getBookDraftFieldErrors, type BookDraft } from '../shared/types.js'

export interface ValidationResult {
  value?: BookDraft
  errors: Record<string, string>
}

export function validateBookDraft(input: unknown): ValidationResult {
  const validation = bookDraftSchema.safeParse(input)
  if (!validation.success) return { errors: getBookDraftFieldErrors(validation.error) }
  return { value: validation.data, errors: {} }
}
