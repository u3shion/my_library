import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { LoadingState } from './components/RequestState'
import './App.css'

const LibraryPage = lazy(() => import('./pages/LibraryPage').then((module) => ({ default: module.LibraryPage })))
const BookDetailsPage = lazy(() => import('./pages/BookDetailsPage').then((module) => ({ default: module.BookDetailsPage })))
const BookFormPage = lazy(() => import('./pages/BookFormPage').then((module) => ({ default: module.BookFormPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))

function App() {
  return <div className="app-shell">
    <Header />
    <Suspense fallback={<main className="main-content page-content"><LoadingState label="Загружаем страницу…" /></main>}>
      <Routes>
        <Route path="/" element={<Navigate to="/books" replace />} />
        <Route path="/books" element={<LibraryPage />} />
        <Route path="/books/new" element={<BookFormPage mode="create" />} />
        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route path="/books/:id/edit" element={<BookFormPage mode="edit" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
    <footer className="footer"><span className="brand-mark" aria-hidden="true">П</span><p>Полка · Ваша личная библиотека</p><p>Данные сохраняются через REST API</p></footer>
  </div>
}

export default App
