import { Navigate, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { BookDetailsPage } from './pages/BookDetailsPage'
import { BookFormPage } from './pages/BookFormPage'
import { LibraryPage } from './pages/LibraryPage'
import { NotFoundPage } from './pages/NotFoundPage'
import './App.css'

function App() {
  return <div className="app-shell">
    <Header />
    <Routes>
      <Route path="/" element={<Navigate to="/books" replace />} />
      <Route path="/books" element={<LibraryPage />} />
      <Route path="/books/new" element={<BookFormPage mode="create" />} />
      <Route path="/books/:id" element={<BookDetailsPage />} />
      <Route path="/books/:id/edit" element={<BookFormPage mode="edit" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <footer className="footer"><span className="brand-mark" aria-hidden="true">П</span><p>Полка · Ваша личная библиотека</p><p>Данные сохраняются через REST API</p></footer>
  </div>
}

export default App
