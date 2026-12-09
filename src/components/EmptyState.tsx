import { BookIcon, SearchIcon } from './icons'

interface EmptyStateProps { variant: 'library' | 'search'; title: string; description: string; actionLabel: string; onAction: () => void }

export function EmptyState({ variant, title, description, actionLabel, onAction }: EmptyStateProps) {
  const Icon = variant === 'search' ? SearchIcon : BookIcon
  return <div className="empty-state" role="status"><div><span className="empty-state__icon"><Icon /></span><h3>{title}</h3><p>{description}</p><button className="primary-button" type="button" onClick={onAction}>{actionLabel}</button></div></div>
}
