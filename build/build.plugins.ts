import vue from '@vitejs/plugin-vue'
import checker from 'vite-plugin-checker'
import { sprite } from './build.sprite.ts'
import { publicEntry } from './build.public.ts'
import { projectRoot } from './build.aliases.ts'
import { portfolioBundle } from 'portfolio-vue-tools/bundle'

/**
 * Подключает плагины сборки и проверки кода при разработке.
 * @param mode - Режим запуска Vite.
 */
export function createPlugins(mode: string) {
  const plugins = [vue(), sprite, portfolioBundle(projectRoot)]
  plugins.push(publicEntry(projectRoot))

  if (mode === 'development') {
    const checks = checker({
      root: projectRoot,
      vueTsc: true,
      eslint: { lintCommand: 'eslint --config build/eslint.config.js src' },
      enableBuild: false,
    })

    plugins.push(checks)
  }

  return plugins
}
