import type { Plugin } from 'vite'
import { normalizePath } from 'vite'
import { join, relative } from 'node:path'
import { readdirSync, readFileSync } from 'node:fs'

/**
 * Использует public/index.html как точку входа сайта.
 * @param projectRoot - Абсолютный путь к корню сайта.
 */
export function publicEntry(projectRoot: string): Plugin {
  const root = join(projectRoot, 'public')
  const outDir = join(projectRoot, 'dist')
  const source = join(projectRoot, 'src')
  const alias = { '/src': normalizePath(source) }

  return {
    name: 'site:public-entry',

    /** Задаёт пути к исходникам, тестам и результатам сборки относительно корня сайта. */
    config() {
      return {
        root,
        publicDir: false,
        envDir: projectRoot,
        resolve: { alias },
        server: { fs: { allow: [projectRoot] } },
        build: { outDir, emptyOutDir: true },
        test: { root: projectRoot },
      }
    },

    transformIndexHtml: {
      order: 'pre',

      /**
       * Исправляет ссылки на исходники в HTML для разработки и сборки.
       * @param html - Разметка входной страницы.
       * @param context - Контекст обработки HTML в Vite.
       */
      handler(html, context) {
        const path = context.server ? '/@fs/' + alias['/src'] : '../src'
        return html.replaceAll('href="/src/', `href="${path}/`)
      },
    },

    /**
     * Добавляет общедоступные файлы в сборку без повторного копирования index.html.
     * @param _ - Неиспользуемые настройки вывода.
     * @param bundle - Файлы текущей сборки для проверки совпадений имён.
     */
    generateBundle(_, bundle) {
      const entries = readdirSync(root, { recursive: true, withFileTypes: true })
      for (const entry of entries) {
        if (!entry.isFile()) continue

        const path = join(entry.parentPath, entry.name)
        const localPath = relative(root, path)
        const fileName = normalizePath(localPath)
        if (fileName === 'index.html') {
          continue
        }

        if (Object.hasOwn(bundle, fileName)) {
          throw new Error('Публичный файл совпадает с результатом сборки: ' + fileName)
        }

        const source = readFileSync(path)
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }
}
