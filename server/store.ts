import { readFile, rename, writeFile } from 'node:fs/promises'
import { bookCollectionSchema, type Book } from '../shared/types.js'
import { serverConfig } from './config.js'
import { resetBooksData } from './dataFiles.js'

const dataPath = serverConfig.dataFile
const temporaryDataPath = `${dataPath}.tmp`

class BookStore {
  private books: Book[] = []
  private writeQueue: Promise<void> = Promise.resolve()

  async initialize(): Promise<void> {
    let rawData: string
    try {
      rawData = await readFile(dataPath, 'utf8')
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
      await resetBooksData()
      rawData = await readFile(dataPath, 'utf8')
    }
    this.books = bookCollectionSchema.parse(JSON.parse(rawData))
  }

  getAll(): Book[] {
    return this.books.map((book) => ({ ...book }))
  }

  getById(id: string): Book | undefined {
    const book = this.books.find((item) => item.id === id)
    return book ? { ...book } : undefined
  }

  async create(book: Book): Promise<Book> {
    this.books = [book, ...this.books]
    await this.persist()
    return { ...book }
  }

  async update(id: string, changes: Partial<Book>): Promise<Book | undefined> {
    const currentBook = this.books.find((book) => book.id === id)
    if (!currentBook) return undefined

    const updatedBook = { ...currentBook, ...changes, id: currentBook.id, createdAt: currentBook.createdAt }
    this.books = this.books.map((book) => book.id === id ? updatedBook : book)
    await this.persist()
    return { ...updatedBook }
  }

  async delete(id: string): Promise<boolean> {
    const previousLength = this.books.length
    this.books = this.books.filter((book) => book.id !== id)
    if (this.books.length === previousLength) return false
    await this.persist()
    return true
  }

  private async persist(): Promise<void> {
    const snapshot = JSON.stringify(this.books, null, 2)
    this.writeQueue = this.writeQueue.then(async () => {
      await writeFile(temporaryDataPath, snapshot, 'utf8')
      await rename(temporaryDataPath, dataPath)
    })
    await this.writeQueue
  }
}

export const bookStore = new BookStore()
