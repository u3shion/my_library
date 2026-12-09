import { useEffect, useState, type FormEvent } from 'react'
import type { Book, BookDraft, ReadingStatus } from '../types/Book'
import { CloseIcon } from './icons'

interface BookFormProps { book: Book | null; onSave: (draft: BookDraft) => void; onClose: () => void }
const currentYear = new Date().getFullYear()

export function BookForm({ book, onSave, onClose }: BookFormProps) {
  const [title, setTitle] = useState(book?.title ?? '')
  const [author, setAuthor] = useState(book?.author ?? '')
  const [genre, setGenre] = useState(book?.genre ?? '')
  const [year, setYear] = useState(String(book?.year ?? currentYear))
  const [status, setStatus] = useState<ReadingStatus>(book?.status ?? 'planned')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = '' }
  }, [onClose])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!title.trim()) nextErrors.title = 'Введите название книги'
    if (!author.trim()) nextErrors.author = 'Введите имя автора'
    if (!genre.trim()) nextErrors.genre = 'Укажите жанр'
    const numericYear = Number(year)
    if (!Number.isInteger(numericYear) || numericYear < 0 || numericYear > currentYear) nextErrors.year = `Укажите год от 0 до ${currentYear}`
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) onSave({ title: title.trim(), author: author.trim(), genre: genre.trim(), year: numericYear, status })
  }

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="book-form-title">
      <div className="modal__header"><div><h2 id="book-form-title">{book ? 'Редактировать книгу' : 'Новая книга'}</h2><p>{book ? 'Обновите информацию на своей полке.' : 'Добавьте новую историю в коллекцию.'}</p></div><button className="icon-button modal__close" type="button" onClick={onClose} aria-label="Закрыть форму"><CloseIcon /></button></div>
      <form className="book-form" onSubmit={handleSubmit} noValidate><div className="form-grid">
        <div className="form-field form-field--full"><label htmlFor="title">Название</label><input id="title" autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Например, Маленький принц" aria-invalid={Boolean(errors.title)} />{errors.title && <span className="field-error">{errors.title}</span>}</div>
        <div className="form-field form-field--full"><label htmlFor="author">Автор</label><input id="author" value={author} onChange={(event) => setAuthor(event.target.value)} placeholder="Имя и фамилия" aria-invalid={Boolean(errors.author)} />{errors.author && <span className="field-error">{errors.author}</span>}</div>
        <div className="form-field"><label htmlFor="genre">Жанр</label><input id="genre" value={genre} onChange={(event) => setGenre(event.target.value)} placeholder="Роман" aria-invalid={Boolean(errors.genre)} />{errors.genre && <span className="field-error">{errors.genre}</span>}</div>
        <div className="form-field"><label htmlFor="year">Год издания</label><input id="year" type="number" min="0" max={currentYear} value={year} onChange={(event) => setYear(event.target.value)} aria-invalid={Boolean(errors.year)} />{errors.year && <span className="field-error">{errors.year}</span>}</div>
        <div className="form-field form-field--full"><label htmlFor="status">Статус чтения</label><select id="status" value={status} onChange={(event) => setStatus(event.target.value as ReadingStatus)}><option value="planned">В планах</option><option value="reading">Читаю сейчас</option><option value="finished">Прочитано</option></select></div>
      </div><div className="modal__actions"><button className="secondary-button" type="button" onClick={onClose}>Отмена</button><button className="primary-button" type="submit">{book ? 'Сохранить' : 'Добавить книгу'}</button></div></form>
    </section>
  </div>
}
