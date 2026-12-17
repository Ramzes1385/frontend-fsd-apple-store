import { preview } from 'vite'

const host = '127.0.0.1'
const port = Number(process.env.PREVIEW_PORT ?? 4173)

export const baseURL = `http://${host}:${port}`

/** Запускает сервер собранного сайта и возвращает функцию его остановки. */
export default async function startPreview() {
  const options = { host, port, strictPort: true }
  const server = await preview({ preview: options })
  return () => server.close()
}
