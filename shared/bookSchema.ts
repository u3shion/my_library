import { z } from 'zod'

export const READING_STATUS_VALUES = ['planned', 'reading', 'finished'] as const

const currentYear = new Date().getFullYear()
const yearError = `Укажите год от 0 до ${currentYear}`

const requiredText = (message: string, maxLength: number) => z.string({ error: message })
  .trim()
  .min(1, message)
  .max(maxLength, `Максимальная длина — ${maxLength} символов`)

export const bookDraftSchema = z.object({
  title: requiredText('Введите название книги', 200),
  author: requiredText('Введите имя автора', 160),
  genre: requiredText('Укажите жанр', 100),
  year: z.preprocess(
    (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
    z.coerce.number({ error: yearError }).int(yearError).min(0, yearError).max(currentYear, yearError),
  ),
  status: z.enum(READING_STATUS_VALUES, { error: 'Выберите корректный статус чтения' }),
}).strict()

export const bookSchema = bookDraftSchema.extend({
  id: z.string().trim().min(1),
  createdAt: z.string().datetime(),
})

export const bookCollectionSchema = z.array(bookSchema)

export type ReadingStatus = (typeof READING_STATUS_VALUES)[number]
export type BookDraft = z.output<typeof bookDraftSchema>
export type Book = z.output<typeof bookSchema>

export function getBookDraftFieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const issue of error.issues) {
    const field = typeof issue.path[0] === 'string' ? issue.path[0] : 'body'
    errors[field] ??= issue.message
  }
  return errors
}
