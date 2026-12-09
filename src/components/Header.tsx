import { Link, NavLink } from 'react-router-dom'
import { PlusIcon } from './icons'

export function Header() {
  return <header className="topbar">
    <Link className="brand" to="/books" aria-label="Полка — на главную"><span className="brand-mark" aria-hidden="true">П</span><span><strong>Полка</strong><small>личная библиотека</small></span></Link>
    <nav className="topbar__nav" aria-label="Основная навигация"><NavLink to="/books">Все книги</NavLink><Link className="primary-button" to="/books/new"><PlusIcon />Добавить книгу</Link></nav>
  </header>
}
