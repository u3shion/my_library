import type { StatusFilter } from '../types/Book'
import { CloseIcon, SearchIcon } from './icons'

interface FilterBarProps {
  search: string
  status: StatusFilter
  onSearchChange: (value: string) => void
  onStatusChange: (value: StatusFilter) => void
}

export function FilterBar({ search, status, onSearchChange, onStatusChange }: FilterBarProps) {
  return <div className="filters">
    <div className="search-field"><SearchIcon /><input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Название, автор или жанр..." aria-label="Поиск книг" />{search && <button className="search-field__clear" type="button" onClick={() => onSearchChange('')} aria-label="Очистить поиск"><CloseIcon /></button>}</div>
    <div className="select-wrap"><select className="filter-select" value={status} onChange={(event) => onStatusChange(event.target.value as StatusFilter)} aria-label="Фильтр по статусу"><option value="all">Все статусы</option><option value="reading">Читаю сейчас</option><option value="finished">Прочитано</option><option value="planned">В планах</option></select></div>
  </div>
}
