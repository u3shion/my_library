import { useState, type FormEvent } from 'react'
import { READING_STATUSES, type Book, type BookDraft, type ReadingStatus } from '../types/Book'

interface BookFormProps {
  book?: Book
  isSubmitting: boolean
  serverErrors?: Record<string, string>
  onSave: (draft: BookDraft) => void
  onCancel: () => void
}

const currentYear = new Date().getFullYear()

export function BookForm({ book, isSubmitting, serverErrors = {}, onSave, onCancel }: BookFormProps) {
  const [title, setTitle] = useState(book?.title ?? '')
  const [author, setAuthor] = useState(book?.author ?? '')
  const [genre, setGenre] = useState(book?.genre ?? '')
  const [year, setYear] = useState(String(book?.year ?? currentYear))
  const [status, setStatus] = useState<ReadingStatus>(book?.status ?? 'planned')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!title.trim()) nextErrors.title = 'Введите название книги'
    if (!author.trim()) nextErrors.author = 'Введите имя автора'
    if (!genre.trim()) nextErrors.genre = 'Укажите жанр'
    const trimmedYear = year.trim()
    const numericYear = Number(trimmedYear)
    if (!trimmedYear || !Number.isInteger(numericYear) || numericYear < 0 || numericYear > currentYear) nextErrors.year = `Укажите год от 0 до ${currentYear}`
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) onSave({ title: title.trim(), author: author.trim(), genre: genre.trim(), year: numericYear, status })
  }

  const getError = (field: string) => errors[field] ?? serverErrors[field]

  return <form className="book-form book-form--page" onSubmit={handleSubmit} noValidate><div className="form-grid">
    <div className="form-field form-field--full"><label htmlFor="title">Название</label><input id="title" autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Например, Маленький принц" aria-invalid={Boolean(getError('title'))} />{getError('title') && <span className="field-error">{getError('title')}</span>}</div>
    <div className="form-field form-field--full"><label htmlFor="author">Автор</label><input id="author" value={author} onChange={(event) => setAuthor(event.target.value)} placeholder="Имя и фамилия" aria-invalid={Boolean(getError('author'))} />{getError('author') && <span className="field-error">{getError('author')}</span>}</div>
    <div className="form-field"><label htmlFor="genre">Жанр</label><input id="genre" value={genre} onChange={(event) => setGenre(event.target.value)} placeholder="Роман" aria-invalid={Boolean(getError('genre'))} />{getError('genre') && <span className="field-error">{getError('genre')}</span>}</div>
    <div className="form-field"><label htmlFor="year">Год издания</label><input id="year" type="number" min="0" max={currentYear} value={year} onChange={(event) => setYear(event.target.value)} aria-invalid={Boolean(getError('year'))} />{getError('year') && <span className="field-error">{getError('year')}</span>}</div>
    <div className="form-field form-field--full"><label htmlFor="status">Статус чтения</label><select id="status" value={status} onChange={(event) => setStatus(event.target.value as ReadingStatus)}>{READING_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
  </div><div className="modal__actions"><button className="secondary-button" type="button" onClick={onCancel} disabled={isSubmitting}>Отмена</button><button className="primary-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Сохраняем…' : book ? 'Сохранить изменения' : 'Добавить книгу'}</button></div></form>
}
