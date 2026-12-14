import { useState, type FormEvent } from 'react'
import { bookDraftSchema, getBookDraftFieldErrors, READING_STATUSES, type Book, type BookDraft, type ReadingStatus } from '../types/Book'

interface BookFormProps {
  book?: Book
  isSubmitting: boolean
  serverErrors?: Record<string, string>
  onSave: (draft: BookDraft) => void
  onCancel: () => void
  onFieldChange: (field: keyof BookDraft) => void
}

const currentYear = new Date().getFullYear()

export function BookForm({ book, isSubmitting, serverErrors = {}, onSave, onCancel, onFieldChange }: BookFormProps) {
  const [title, setTitle] = useState(book?.title ?? '')
  const [author, setAuthor] = useState(book?.author ?? '')
  const [genre, setGenre] = useState(book?.genre ?? '')
  const [year, setYear] = useState(String(book?.year ?? currentYear))
  const [status, setStatus] = useState<ReadingStatus>(book?.status ?? 'planned')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const clearFieldError = (field: keyof BookDraft) => {
    setErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors
      const nextErrors = { ...currentErrors }
      delete nextErrors[field]
      return nextErrors
    })
    onFieldChange(field)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = bookDraftSchema.safeParse({ title, author, genre, year, status })
    if (!validation.success) {
      setErrors(getBookDraftFieldErrors(validation.error))
      return
    }
    setErrors({})
    onSave(validation.data)
  }

  const getError = (field: string) => errors[field] ?? serverErrors[field]

  return <form className="book-form book-form--page" onSubmit={handleSubmit} noValidate><div className="form-grid">
    <div className="form-field form-field--full"><label htmlFor="title">Название</label><input id="title" autoFocus value={title} onChange={(event) => { setTitle(event.target.value); clearFieldError('title') }} placeholder="Например, Маленький принц" aria-invalid={Boolean(getError('title'))} />{getError('title') && <span className="field-error">{getError('title')}</span>}</div>
    <div className="form-field form-field--full"><label htmlFor="author">Автор</label><input id="author" value={author} onChange={(event) => { setAuthor(event.target.value); clearFieldError('author') }} placeholder="Имя и фамилия" aria-invalid={Boolean(getError('author'))} />{getError('author') && <span className="field-error">{getError('author')}</span>}</div>
    <div className="form-field"><label htmlFor="genre">Жанр</label><input id="genre" value={genre} onChange={(event) => { setGenre(event.target.value); clearFieldError('genre') }} placeholder="Роман" aria-invalid={Boolean(getError('genre'))} />{getError('genre') && <span className="field-error">{getError('genre')}</span>}</div>
    <div className="form-field"><label htmlFor="year">Год издания</label><input id="year" type="number" min="0" max={currentYear} value={year} onChange={(event) => { setYear(event.target.value); clearFieldError('year') }} aria-invalid={Boolean(getError('year'))} />{getError('year') && <span className="field-error">{getError('year')}</span>}</div>
    <div className="form-field form-field--full"><label htmlFor="status">Статус чтения</label><select id="status" value={status} onChange={(event) => { setStatus(event.target.value as ReadingStatus); clearFieldError('status') }}>{READING_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
  </div><div className="modal__actions"><button className="secondary-button" type="button" onClick={onCancel} disabled={isSubmitting}>Отмена</button><button className="primary-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Сохраняем…' : book ? 'Сохранить изменения' : 'Добавить книгу'}</button></div></form>
}
