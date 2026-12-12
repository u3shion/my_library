import { copyFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { serverConfig } from './config.js'

export async function resetBooksData(): Promise<void> {
  await mkdir(dirname(serverConfig.dataFile), { recursive: true })
  await copyFile(serverConfig.seedDataFile, serverConfig.dataFile)
}
