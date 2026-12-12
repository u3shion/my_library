import 'dotenv/config'
import { resolve } from 'node:path'

const configuredPort = Number(process.env.PORT)

export const serverConfig = {
  port: Number.isInteger(configuredPort) && configuredPort > 0 ? configuredPort : 3002,
  dataFile: resolve(process.cwd(), process.env.DATA_FILE?.trim() || 'server/data/books.json'),
  seedDataFile: resolve(process.cwd(), process.env.SEED_DATA_FILE?.trim() || 'server/data/books.seed.json'),
}
