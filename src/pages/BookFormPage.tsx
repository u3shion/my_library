import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ApiError, createBook, updateBook } from '../api/books'
import { BookForm } from '../components/BookForm'
import { ErrorState, LoadingState, NotFoundState } from '../components/RequestState'
import { useApiResource } from '../hooks/useApiResource'
import type { Book, BookDraft } from '../types/Book'

interface BookFormPageProps { mode: 'create' | 'edit' }

export function BookFormPage({ mode }: BookFormPageProps) {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({})
  const bookRequest = useApiResource<Book>(mode === 'edit' ? `/books/${encodeURIComponent(id)}` : null)

  const handleSave = async (draft: BookDraft) => {
    setIsSubmitting(true)
    setSubmitError(null)
    setServerErrors({})
    try {
      const savedBook = mode === 'create' ? await createBook(draft) : await updateBook(id, draft)
      navigate(`/books/${savedBook.id}`, { replace: true, state: { toast: mode === 'create' ? 'Книга добавлена на полку' : 'Изменения сохранены' } })
    } catch (requestError) {
      setSubmitError(requestError instanceof Error ? requestError.message : 'Не удалось сохранить книгу')
      if (requestError instanceof ApiError && requestError.details) setServerErrors(requestError.details)
    } finally { setIsSubmitting(false) }
  }

  const handleFieldChange = (field: keyof BookDraft) => {
    setSubmitError(null)
    setServerErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors
      const nextErrors = { ...currentErrors }
      delete nextErrors[field]
      return nextErrors
    })
  }

  if (mode === 'edit' && bookRequest.isLoading) return <main className="main-content page-content"><LoadingState label="Загружаем книгу…" /></main>
  if (mode === 'edit' && bookRequest.status === 404) return <main className="main-content page-content"><NotFoundState /></main>
  if (mode === 'edit' && bookRequest.error) return <main className="main-content page-content"><ErrorState message={bookRequest.error} onRetry={bookRequest.reload} /></main>

  return <main className="main-content page-content"><Link className="back-link" to={mode === 'edit' ? `/books/${id}` : '/books'}>Отменить и вернуться</Link><section className="form-page"><div className="form-page__heading"><p className="eyebrow">{mode === 'create' ? 'Новая запись' : 'Изменение записи'}</p><h1>{mode === 'create' ? 'Добавить книгу' : 'Редактировать книгу'}</h1><p>{mode === 'create' ? 'Заполните сведения, и книга появится в общей коллекции.' : 'Обновите информацию — изменения сразу сохранятся на сервере.'}</p></div>{submitError && <div className="inline-error" role="alert">{submitError}</div>}<BookForm book={bookRequest.data ?? undefined} isSubmitting={isSubmitting} serverErrors={serverErrors} onSave={handleSave} onCancel={() => navigate(mode === 'edit' ? `/books/${id}` : '/books')} onFieldChange={handleFieldChange} /></section></main>
}
