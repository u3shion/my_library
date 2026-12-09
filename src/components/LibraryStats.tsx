import type { Book } from '../types/Book'
import { BookIcon, BookmarkIcon, CheckIcon, ClockIcon } from './icons'

interface LibraryStatsProps { books: Book[] }

export function LibraryStats({ books }: LibraryStatsProps) {
  const stats = [
    { label: 'Всего книг', value: books.length, icon: BookIcon },
    { label: 'Читаю сейчас', value: books.filter((book) => book.status === 'reading').length, icon: ClockIcon },
    { label: 'Прочитано', value: books.filter((book) => book.status === 'finished').length, icon: CheckIcon },
    { label: 'В планах', value: books.filter((book) => book.status === 'planned').length, icon: BookmarkIcon },
  ]
  return <section className="stats" aria-label="Статистика библиотеки">{stats.map(({ label, value, icon: Icon }) => <article className="stat" key={label}><div className="stat__top"><strong className="stat__value">{value}</strong><span className="stat__icon"><Icon /></span></div><p className="stat__label">{label}</p></article>)}</section>
}
