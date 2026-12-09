import { useMemo, useState } from 'react'
import { BookCard } from './components/BookCard'
import { BookForm } from './components/BookForm'
import { ConfirmDialog } from './components/ConfirmDialog'
import { EmptyState } from './components/EmptyState'
import { FilterBar } from './components/FilterBar'
import { Header } from './components/Header'
import { LibraryStats } from './components/LibraryStats'
import { Toast } from './components/Toast'
import { initialBooks } from './data/books'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { Book, BookDraft, ReadingStatus, StatusFilter } from './types/Book'
import './App.css'

const normalize = (value: string) => value.trim().toLocaleLowerCase('ru-RU')

function App() {
  const [books, setBooks] = useLocalStorage<Book[]>('polka-books', initialBooks)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const filteredBooks = useMemo(() => {
    const query = normalize(search)
    return books.filter((book) => {
      const matchesStatus = statusFilter === 'all' || book.status === statusFilter
      const matchesSearch = query.length === 0 || [book.title, book.author, book.genre].some((value) => normalize(value).includes(query))
      return matchesStatus && matchesSearch
    })
  }, [books, search, statusFilter])

  const openAddForm = () => { setEditingBook(null); setIsFormOpen(true) }
  const openEditForm = (book: Book) => { setEditingBook(book); setIsFormOpen(true) }
  const closeForm = () => { setIsFormOpen(false); setEditingBook(null) }

  const handleSave = (draft: BookDraft) => {
    if (editingBook) {
      setBooks((current) => current.map((book) => book.id === editingBook.id ? { ...book, ...draft } : book))
      setToast('Изменения сохранены')
    } else {
      const newBook: Book = { ...draft, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
      setBooks((current) => [newBook, ...current])
      setToast('Книга добавлена на полку')
    }
    closeForm()
  }

  const handleStatusChange = (id: string, status: ReadingStatus) => {
    setBooks((current) => current.map((book) => book.id === id ? { ...book, status } : book))
    setToast('Статус книги обновлён')
  }

  const handleDelete = () => {
    if (!bookToDelete) return
    setBooks((current) => current.filter((book) => book.id !== bookToDelete.id))
    setBookToDelete(null)
    setToast('Книга удалена')
  }

  const resetFilters = () => { setSearch(''); setStatusFilter('all') }
  const hasActiveFilters = search.trim().length > 0 || statusFilter !== 'all'

  return <div className="app-shell">
    <Header onAddBook={openAddForm} />
    <main className="main-content">
      <section className="hero" aria-labelledby="page-title"><div className="hero__copy"><p className="eyebrow">Домашняя библиотека</p><h1 id="page-title">Каждая история —<br />на своём месте.</h1><p className="hero__description">Собирайте книги, отмечайте прогресс и всегда знайте, что почитать следующим.</p></div><div className="hero__quote" aria-label="Цитата о чтении"><span className="hero__quote-mark" aria-hidden="true">“</span><blockquote>Комната без книг подобна<br />телу без души.</blockquote><cite>Марк Туллий Цицерон</cite></div></section>
      <LibraryStats books={books} />
      <section className="library" aria-labelledby="library-title"><div className="library__heading"><div><p className="eyebrow">Коллекция</p><h2 id="library-title">Мои книги</h2></div><p className="library__count">{filteredBooks.length} {filteredBooks.length === 1 ? 'книга' : 'книг'}</p></div><FilterBar search={search} status={statusFilter} onSearchChange={setSearch} onStatusChange={setStatusFilter} />
        {filteredBooks.length > 0 ? <div className="book-grid" aria-live="polite">{filteredBooks.map((book) => <BookCard key={book.id} book={book} onEdit={openEditForm} onDelete={setBookToDelete} onStatusChange={handleStatusChange} />)}</div> : hasActiveFilters ? <EmptyState variant="search" title="Ничего не нашлось" description="Попробуйте изменить запрос или сбросить фильтры — возможно, нужная книга уже рядом." actionLabel="Сбросить фильтры" onAction={resetFilters} /> : <EmptyState variant="library" title="Полка пока пуста" description="Добавьте первую книгу — так начинается каждая большая библиотека." actionLabel="Добавить книгу" onAction={openAddForm} />}
      </section>
    </main>
    <footer className="footer"><span className="brand-mark" aria-hidden="true">П</span><p>Полка · Ваша личная библиотека</p><p>Данные хранятся только в вашем браузере</p></footer>
    {isFormOpen && <BookForm book={editingBook} onSave={handleSave} onClose={closeForm} />}
    {bookToDelete && <ConfirmDialog bookTitle={bookToDelete.title} onConfirm={handleDelete} onCancel={() => setBookToDelete(null)} />}
    {toast && <Toast message={toast} onClose={() => setToast(null)} />}
  </div>
}

export default App
