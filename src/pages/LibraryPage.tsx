import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { deleteBook, updateBook } from '../api/books'
import { BookCard } from '../components/BookCard'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EmptyState } from '../components/EmptyState'
import { FilterBar } from '../components/FilterBar'
import { LibraryStats } from '../components/LibraryStats'
import { Pagination } from '../components/Pagination'
import { ErrorState, LoadingState } from '../components/RequestState'
import { Toast } from '../components/Toast'
import { useApiResource } from '../hooks/useApiResource'
import { READING_STATUS_VALUES, type Book, type BookDraft, type BookListResponse, type ReadingStatus, type StatusFilter } from '../types/Book'
import { formatBookCount } from '../utils/plural'

interface NavigationState { toast?: string }

function isReadingStatus(value: string | null): value is ReadingStatus {
  return value !== null && READING_STATUS_VALUES.some((status) => status === value)
}

export function LibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const navigationState = location.state as NavigationState | null
  const [toast, setToast] = useState<string | null>(navigationState?.toast ?? null)
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null)
  const [mutationError, setMutationError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const search = searchParams.get('q') ?? ''
  const rawStatus = searchParams.get('status')
  const status: StatusFilter = isReadingStatus(rawStatus) ? rawStatus : 'all'
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const apiQuery = new URLSearchParams({ q: search, status, page: String(page), limit: '6' })
  const { data, isLoading, error, reload } = useApiResource<BookListResponse>(`/books?${apiQuery}`)

  const updateQuery = useCallback((changes: Record<string, string | null>, replace = false) => {
    const nextParams = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([key, value]) => {
      if (!value || value === 'all' || value === '1') nextParams.delete(key)
      else nextParams.set(key, value)
    })
    setSearchParams(nextParams, { preventScrollReset: true, replace })
  }, [searchParams, setSearchParams])

  useEffect(() => {
    if (rawStatus !== null && !isReadingStatus(rawStatus)) updateQuery({ status: null, page: null }, true)
  }, [rawStatus, updateQuery])

  const handleSearchChange = useCallback((value: string) => {
    updateQuery({ q: value, page: null }, true)
  }, [updateQuery])

  const handleStatusChange = async (book: Book, nextStatus: ReadingStatus) => {
    setMutationError(null)
    const draft: BookDraft = { title: book.title, author: book.author, genre: book.genre, year: book.year, status: nextStatus }
    try {
      await updateBook(book.id, draft)
      setToast('Статус книги обновлён')
      reload()
    } catch (requestError) {
      setMutationError(requestError instanceof Error ? requestError.message : 'Не удалось обновить книгу')
    }
  }

  const handleDelete = async () => {
    if (!bookToDelete || isDeleting) return
    setIsDeleting(true)
    setMutationError(null)
    try {
      await deleteBook(bookToDelete.id)
      setBookToDelete(null)
      setToast('Книга удалена')
      if (data?.items.length === 1 && page > 1) updateQuery({ page: String(page - 1) })
      else reload()
    } catch (requestError) {
      setBookToDelete(null)
      setMutationError(requestError instanceof Error ? requestError.message : 'Не удалось удалить книгу')
    } finally {
      setIsDeleting(false)
    }
  }

  const hasSearch = search.trim().length > 0
  const hasStatusFilter = status !== 'all'
  const hasActiveFilters = hasSearch || hasStatusFilter
  const resetStatusFilter = () => updateQuery({ status: null, page: null })
  const clearSearch = () => updateQuery({ q: null, page: null }, true)

  return <main className="main-content">
    <section className="hero" aria-labelledby="page-title"><div className="hero__copy"><p className="eyebrow">Домашняя библиотека</p><h1 id="page-title">Каждая история —<br />на своём месте.</h1><p className="hero__description">Собирайте книги, отмечайте прогресс и всегда знайте, что почитать следующим.</p></div><div className="hero__quote" aria-label="Цитата о чтении"><span className="hero__quote-mark" aria-hidden="true">“</span><blockquote>Комната без книг подобна<br />телу без души.</blockquote><cite>Марк Туллий Цицерон</cite></div></section>
    {data && <LibraryStats total={data.total} shown={data.items.length} page={data.page} totalPages={data.totalPages} />}
    <section className="library" aria-labelledby="library-title"><div className="library__heading"><div><p className="eyebrow">Коллекция</p><h2 id="library-title">Мои книги</h2></div>{data && <p className="library__count">{formatBookCount(data.total)}</p>}</div>
      <FilterBar search={search} status={status} onSearchChange={handleSearchChange} onStatusChange={(value) => updateQuery({ status: value, page: null })} />
      {mutationError && <div className="inline-error" role="alert">{mutationError}</div>}
      <div className="library__results" aria-busy={isLoading}>{isLoading ? <LoadingState /> : error ? <ErrorState message={error} onRetry={reload} /> : data && data.items.length > 0 ? <><div className="book-grid" aria-live="polite">{data.items.map((book) => <BookCard key={book.id} book={book} onDelete={setBookToDelete} onStatusChange={handleStatusChange} />)}</div><Pagination page={data.page} totalPages={data.totalPages} onPageChange={(nextPage) => updateQuery({ page: String(nextPage) })} /></> : hasActiveFilters ? <EmptyState variant="search" title="Ничего не нашлось" description={hasStatusFilter ? 'В выбранном статусе совпадений нет. Сбросьте статус, чтобы продолжить поиск по всей библиотеке.' : 'Попробуйте изменить поисковый запрос — возможно, нужная книга уже рядом.'} actionLabel={hasStatusFilter ? 'Искать по всем статусам' : 'Очистить поиск'} onAction={hasStatusFilter ? resetStatusFilter : clearSearch} /> : <EmptyState variant="library" title="Полка пока пуста" description="Добавьте первую книгу — так начинается каждая большая библиотека." actionLabel="Добавить книгу" onAction={() => navigate('/books/new')} />}</div>
    </section>
    {bookToDelete && <ConfirmDialog bookTitle={bookToDelete.title} isConfirming={isDeleting} onConfirm={handleDelete} onCancel={() => setBookToDelete(null)} />}
    {toast && <Toast message={toast} onClose={() => { setToast(null); navigate(`${location.pathname}${location.search}`, { replace: true, state: null }) }} />}
  </main>
}
