import { CloseIcon, SearchIcon } from './icons'

interface LoadingStateProps { label?: string }
export function LoadingState({ label = 'Загружаем книги…' }: LoadingStateProps) {
  return <div className="request-state" role="status"><span className="loader" /><p>{label}</p></div>
}

interface ErrorStateProps { message: string; onRetry?: () => void }
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return <div className="request-state request-state--error" role="alert"><span className="request-state__icon"><CloseIcon /></span><h2>Что-то пошло не так</h2><p>{message}</p>{onRetry && <button className="primary-button" type="button" onClick={onRetry}>Повторить запрос</button>}</div>
}

export function NotFoundState() {
  return <div className="request-state"><span className="request-state__icon"><SearchIcon /></span><h2>Книга не найдена</h2><p>Возможно, она была удалена или ссылка устарела.</p></div>
}
