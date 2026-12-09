import type { Book } from '../types/Book'

export const initialBooks: Book[] = [
  { id: 'book-1', title: 'Мастер и Маргарита', author: 'Михаил Булгаков', genre: 'Классика', year: 1967, status: 'finished', createdAt: '2026-01-12T10:00:00.000Z' },
  { id: 'book-2', title: 'Норвежский лес', author: 'Харуки Мураками', genre: 'Роман', year: 1987, status: 'reading', createdAt: '2026-02-04T10:00:00.000Z' },
  { id: 'book-3', title: 'Книжный вор', author: 'Маркус Зусак', genre: 'Драма', year: 2005, status: 'planned', createdAt: '2026-02-18T10:00:00.000Z' },
  { id: 'book-4', title: 'Цветы для Элджернона', author: 'Дэниел Киз', genre: 'Фантастика', year: 1966, status: 'finished', createdAt: '2026-03-01T10:00:00.000Z' },
  { id: 'book-5', title: 'Маленькая жизнь', author: 'Ханья Янагихара', genre: 'Роман', year: 2015, status: 'planned', createdAt: '2026-03-17T10:00:00.000Z' },
  { id: 'book-6', title: 'Тревожные люди', author: 'Фредрик Бакман', genre: 'Современная проза', year: 2019, status: 'reading', createdAt: '2026-04-02T10:00:00.000Z' },
]
