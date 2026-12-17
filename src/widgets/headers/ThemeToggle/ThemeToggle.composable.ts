import { computed } from 'vue'
import { useTheme } from '@/shared/services'

/** Связывает кнопку темы с текущей цветовой схемой и её переключением. */
export function useThemeToggle() {
  const { current, toggle } = useTheme()
  const dark = computed(() => current.value === 'dark')
  return { dark, toggle }
}
