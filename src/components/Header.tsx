import { PlusIcon } from './icons'

interface HeaderProps { onAddBook: () => void }

export function Header({ onAddBook }: HeaderProps) {
  return <header className="topbar">
    <a className="brand" href="#page-title" aria-label="Полка — на главную"><span className="brand-mark" aria-hidden="true">П</span><span><strong>Полка</strong><small>личная библиотека</small></span></a>
    <button className="primary-button" type="button" onClick={onAddBook}><PlusIcon />Добавить книгу</button>
  </header>
}
