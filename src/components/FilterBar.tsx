import { useEffect, useRef, type ChangeEvent } from 'react'
import { READING_STATUSES, type StatusFilter } from '../types/Book'
import { CloseIcon, SearchIcon } from './icons'

interface FilterBarProps {
  search: string
  status: StatusFilter
  onSearchChange: (value: string) => void
  onStatusChange: (value: StatusFilter) => void
}

export function FilterBar({ search, status, onSearchChange, onStatusChange }: FilterBarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const timeoutRef = useRef<number | null>(null)
  const onSearchChangeRef = useRef(onSearchChange)

  useEffect(() => {
    onSearchChangeRef.current = onSearchChange
  }, [onSearchChange])

  useEffect(() => {
    const input = searchInputRef.current
    if (!input || input.value === search) return
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    input.value = search
  }, [search])

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
  }, [])

  const handleSearchInput = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null
      onSearchChangeRef.current(value)
    }, 300)
  }

  const clearSearch = () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    if (searchInputRef.current) searchInputRef.current.value = ''
    onSearchChangeRef.current('')
  }

  return <div className="filters">
    <div className="search-field"><SearchIcon /><input ref={searchInputRef} defaultValue={search} onChange={handleSearchInput} placeholder="Название, автор или жанр..." aria-label="Поиск книг" /><button className="search-field__clear" type="button" onClick={clearSearch} aria-label="Очистить поиск"><CloseIcon /></button></div>
    <div className="select-wrap"><select className="filter-select" value={status} onChange={(event) => onStatusChange(event.target.value as StatusFilter)} aria-label="Фильтр по статусу"><option value="all">Все статусы</option>{READING_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
  </div>
}
