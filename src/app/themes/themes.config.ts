import { ref, readonly, onMounted } from 'vue'
import type { ThemeName, ThemeService } from '@/shared/services'

const storageKey = 'apple-store:theme'

/** Выбирает сохранённую тему или системную цветовую схему. */
function initialTheme(): ThemeName {
  const dark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  const fallback = dark ? 'dark' : 'light'
  try {
    const saved = window.localStorage.getItem(storageKey)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
  } catch {
    return fallback
  }
  return fallback
}

/** Создаёт сервис управления темой приложения. */
export function createTheme(): ThemeService {
  const current = ref<ThemeName>('light')
  let mounted = false

  /**
   * Обновляет тему и применяет её к документу после монтирования.
   * @param value - Новая тема.
   */
  function apply(value: ThemeName) {
    current.value = value
    if (mounted) {
      document.documentElement.dataset.theme = value
    }
  }

  /** Устанавливает начальную тему после монтирования приложения. */
  function restore() {
    mounted = true
    const saved = initialTheme()
    apply(saved)
  }

  /**
   * Применяет тему и по возможности сохраняет выбор в браузере.
   * @param value - Выбранная тема.
   */
  function set(value: ThemeName) {
    apply(value)
    if (!mounted) {
      return
    }
    try {
      window.localStorage.setItem(storageKey, value)
    } catch {
      return
    }
  }

  /** Переключает светлую и тёмную темы. */
  function toggle() {
    const next = current.value === 'light' ? 'dark' : 'light'
    set(next)
  }

  onMounted(restore)
  return { current: readonly(current), set, toggle }
}
