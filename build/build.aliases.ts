import { fileURLToPath } from 'node:url'

const sourceUrl = new URL('../src', import.meta.url)
const projectUrl = new URL('../', import.meta.url)

export const projectRoot = fileURLToPath(projectUrl)

export const aliases = {
  '@': fileURLToPath(sourceUrl),
}
