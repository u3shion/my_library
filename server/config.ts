import 'dotenv/config'
import { fileURLToPath } from 'node:url'
import { basename, dirname, resolve } from 'node:path'

const configuredPort = Number(process.env.PORT)
const moduleDirectory = dirname(fileURLToPath(import.meta.url))
const moduleParentDirectory = dirname(moduleDirectory)
const projectDirectory = basename(moduleParentDirectory) === 'server-dist'
  ? dirname(moduleParentDirectory)
  : moduleParentDirectory

const resolveProjectPath = (value: string): string => resolve(projectDirectory, value)

export const serverConfig = {
  port: Number.isInteger(configuredPort) && configuredPort > 0 ? configuredPort : 3002,
  dataFile: resolveProjectPath(process.env.DATA_FILE?.trim() || 'server/data/books.json'),
  seedDataFile: resolveProjectPath(process.env.SEED_DATA_FILE?.trim() || 'server/data/books.seed.json'),
  clientDirectory: resolveProjectPath('dist'),
}
