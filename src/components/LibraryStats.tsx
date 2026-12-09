import { BookIcon, BookmarkIcon, CheckIcon, ClockIcon } from './icons'

interface LibraryStatsProps { total: number; shown: number; page: number; totalPages: number }

export function LibraryStats({ total, shown, page, totalPages }: LibraryStatsProps) {
  const stats = [
    { label: 'Найдено книг', value: total, icon: BookIcon },
    { label: 'На этой странице', value: shown, icon: CheckIcon },
    { label: 'Текущая страница', value: page, icon: BookmarkIcon },
    { label: 'Всего страниц', value: totalPages, icon: ClockIcon },
  ]
  return <section className="stats" aria-label="Результат запроса">{stats.map(({ label, value, icon: Icon }) => <article className="stat" key={label}><div className="stat__top"><strong className="stat__value">{value}</strong><span className="stat__icon"><Icon /></span></div><p className="stat__label">{label}</p></article>)}</section>
}
