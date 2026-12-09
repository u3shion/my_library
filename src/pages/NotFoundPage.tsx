import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <main className="main-content page-content"><div className="not-found-page"><span>404</span><h1>Такой страницы нет</h1><p>Проверьте адрес или вернитесь к своей библиотеке.</p><Link className="primary-button" to="/books">Открыть библиотеку</Link></div></main>
}
