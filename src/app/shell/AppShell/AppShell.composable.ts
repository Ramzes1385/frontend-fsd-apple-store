import { computed } from 'vue'
import { resolveShell } from '../shell.config'
import type { AppShellProps } from './AppShell.types'

/**
 * Обновляет состав оболочки при изменении настроек страницы.
 * @param props - Вариант оболочки и параметры её частей.
 */
export function useAppShell(props: AppShellProps) {
  return computed(() => resolveShell(props))
}
