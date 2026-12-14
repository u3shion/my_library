import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { deleteBook } from '../api/books'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { ErrorState, LoadingState, NotFoundState } from '../components/RequestState'
import { Toast } from '../components/Toast'
import { useApiResource } from '../hooks/useApiResource'
import { getReadingStatusLabel, type Book } from '../types/Book'

interface NavigationState { toast?: string }

export function BookDetailsPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>((location.state as NavigationState | null)?.toast ?? null)
  const { data: book, isLoading, error, status, reload } = useApiResource<Book>(`/books/${encodeURIComponent(id)}`)

  const handleDelete = async () => {
    if (isDeleting) return
    setIsDeleting(true)
    setDeleteError(null)
    try {
      await deleteBook(id)
      navigate('/books', { replace: true, state: { toast: 'Книга удалена' } })
    } catch (requestError) {
      setShowDeleteDialog(false)
      setDeleteError(requestError instanceof Error ? requestError.message : 'Не удалось удалить книгу')
    } finally {
      setIsDeleting(false)
    }
  }

  return <main className="main-content page-content"><Link className="back-link" to="/books">К списку книг</Link>
    {isLoading ? <LoadingState label="Загружаем книгу…" /> : status === 404 ? <NotFoundState /> : error ? <ErrorState message={error} onRetry={reload} /> : book && <article className="book-details"><div className="book-details__accent"><span>{book.genre}</span></div><div className="book-details__content"><p className="eyebrow">Карточка книги</p><h1>{book.title}</h1><p className="book-details__author">{book.author}</p><dl><div><dt>Год издания</dt><dd>{book.year}</dd></div><div><dt>Статус чтения</dt><dd>{getReadingStatusLabel(book.status)}</dd></div><div><dt>Добавлена</dt><dd>{new Intl.DateTimeFormat('ru-RU').format(new Date(book.createdAt))}</dd></div></dl>{deleteError && <div className="inline-error" role="alert">{deleteError}</div>}<div className="detail-actions"><Link className="primary-button" to={`/books/${book.id}/edit`}>Редактировать</Link><button className="secondary-button secondary-button--danger" type="button" onClick={() => setShowDeleteDialog(true)}>Удалить</button></div></div></article>}
    {showDeleteDialog && book && <ConfirmDialog bookTitle={book.title} isConfirming={isDeleting} onConfirm={handleDelete} onCancel={() => setShowDeleteDialog(false)} />}
    {toast && <Toast message={toast} onClose={() => { setToast(null); navigate(location.pathname, { replace: true, state: null }) }} />}
  </main>
}
