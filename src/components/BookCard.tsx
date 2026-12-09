import type { CSSProperties } from 'react'
import type { Book, ReadingStatus } from '../types/Book'
import { EditIcon, TrashIcon } from './icons'

interface BookCardProps {
  book: Book
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
  onStatusChange: (id: string, status: ReadingStatus) => void
}

const genreColors = ['#7c4f3f', '#3d6170', '#6d6541', '#76577b', '#39634e']
const getAccent = (genre: string) => genreColors[genre.length % genreColors.length]

export function BookCard({ book, onEdit, onDelete, onStatusChange }: BookCardProps) {
  return <article className="book-card" style={{ '--card-accent': getAccent(book.genre) } as CSSProperties}>
    <div className="book-card__top"><p className="book-card__genre">{book.genre}</p><div className="book-card__actions"><button className="icon-button" type="button" onClick={() => onEdit(book)} aria-label={`Редактировать «${book.title}»`}><EditIcon /></button><button className="icon-button icon-button--danger" type="button" onClick={() => onDelete(book)} aria-label={`Удалить «${book.title}»`}><TrashIcon /></button></div></div>
    <h3>{book.title}</h3><p className="book-card__author">{book.author}</p>
    <div className="book-card__footer"><label><span className="book-card__status-label">Статус</span><select className="status-select" value={book.status} onChange={(event) => onStatusChange(book.id, event.target.value as ReadingStatus)}><option value="planned">В планах</option><option value="reading">Читаю</option><option value="finished">Прочитано</option></select></label><span className="book-card__year">{book.year}</span></div>
  </article>
}
