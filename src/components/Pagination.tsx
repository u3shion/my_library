interface PaginationProps { page: number; totalPages: number; onPageChange: (page: number) => void }

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null
  return <nav className="pagination" aria-label="Страницы каталога"><button type="button" onClick={() => onPageChange(page - 1)} disabled={page === 1}>Назад</button><span>Страница {page} из {totalPages}</span><button type="button" onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>Далее</button></nav>
}
