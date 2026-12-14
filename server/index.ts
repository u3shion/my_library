import express, { type ErrorRequestHandler } from 'express'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { serverConfig } from './config.js'
import { bookStore } from './store.js'
import { validateBookDraft } from './validation.js'
import { READING_STATUS_VALUES, type Book, type BookListResponse, type ReadingStatus } from '../shared/types.js'

const app = express()
const port = serverConfig.port
const allowedStatuses = new Set<ReadingStatus>(READING_STATUS_VALUES)

app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.get('/api/books', (request, response) => {
  const query = typeof request.query.q === 'string' ? request.query.q.trim().toLocaleLowerCase('ru-RU') : ''
  const status = typeof request.query.status === 'string' ? request.query.status : 'all'
  const requestedPage = Number(request.query.page) || 1
  const requestedLimit = Number(request.query.limit) || 6
  const page = Math.max(1, Math.floor(requestedPage))
  const limit = Math.min(50, Math.max(1, Math.floor(requestedLimit)))

  if (status !== 'all' && !allowedStatuses.has(status as ReadingStatus)) {
    response.status(400).json({ error: 'Неизвестный статус фильтра' })
    return
  }

  const filteredBooks = bookStore.getAll().filter((book) => {
    const matchesStatus = status === 'all' || book.status === status
    const matchesQuery = !query || [book.title, book.author, book.genre].some((value) => value.toLocaleLowerCase('ru-RU').includes(query))
    return matchesStatus && matchesQuery
  })

  const total = filteredBooks.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * limit
  const result: BookListResponse = { items: filteredBooks.slice(start, start + limit), total, page: safePage, limit, totalPages }
  response.json(result)
})

app.get('/api/books/:id', (request, response) => {
  const book = bookStore.getById(request.params.id)
  if (!book) {
    response.status(404).json({ error: 'Книга не найдена' })
    return
  }
  response.json(book)
})

app.post('/api/books', async (request, response) => {
  const validation = validateBookDraft(request.body)
  if (!validation.value) {
    response.status(400).json({ error: 'Проверьте данные книги', details: validation.errors })
    return
  }

  const book: Book = { ...validation.value, id: randomUUID(), createdAt: new Date().toISOString() }
  const createdBook = await bookStore.create(book)
  response.status(201).location(`/api/books/${createdBook.id}`).json(createdBook)
})

app.put('/api/books/:id', async (request, response) => {
  const validation = validateBookDraft(request.body)
  if (!validation.value) {
    response.status(400).json({ error: 'Проверьте данные книги', details: validation.errors })
    return
  }

  const updatedBook = await bookStore.update(request.params.id, validation.value)
  if (!updatedBook) {
    response.status(404).json({ error: 'Книга не найдена' })
    return
  }
  response.json(updatedBook)
})

app.delete('/api/books/:id', async (request, response) => {
  const deleted = await bookStore.delete(request.params.id)
  if (!deleted) {
    response.status(404).json({ error: 'Книга не найдена' })
    return
  }
  response.status(204).send()
})

const clientDirectory = serverConfig.clientDirectory
app.use(express.static(clientDirectory))
app.use((request, response, next) => {
  if (request.path.startsWith('/api/')) {
    response.status(404).json({ error: 'Маршрут API не найден' })
    return
  }
  if (request.method !== 'GET') {
    next()
    return
  }
  response.sendFile(join(clientDirectory, 'index.html'))
})

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof SyntaxError && 'status' in error && error.status === 400) {
    response.status(400).json({ error: 'Некорректный JSON' })
    return
  }
  console.error(error)
  response.status(500).json({ error: 'Внутренняя ошибка сервера' })
}
app.use(errorHandler)

await bookStore.initialize()
app.listen(port, () => {
  console.log(`Приложение запущено: http://localhost:${port}`)
})
