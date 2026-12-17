import { chunks } from './build.chunks.ts'
import { defineConfig } from 'vitest/config'
import { aliases } from './build.aliases.ts'
import { createPlugins } from './build.plugins.ts'

const include = ['src/**/test/**/*.{spec,test}.ts', 'test/unit/**/*.{spec,test}.ts']
const output = { codeSplitting: chunks }
const build = { rolldownOptions: { output } }
const test = { include, environment: 'jsdom' }

/** Объединяет настройки сборки Vite и тестов Vitest. */
export function createViteConfig() {
  return defineConfig(({ mode }) => ({
    resolve: { alias: aliases },
    plugins: createPlugins(mode),
    build,
    test,
  }))
}
