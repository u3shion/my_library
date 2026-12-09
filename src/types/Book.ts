export type ReadingStatus = 'planned' | 'reading' | 'finished'
export type StatusFilter = 'all' | ReadingStatus

export interface Book {
  id: string
  title: string
  author: string
  genre: string
  year: number
  status: ReadingStatus
  createdAt: string
}

export type BookDraft = Omit<Book, 'id' | 'createdAt'>
