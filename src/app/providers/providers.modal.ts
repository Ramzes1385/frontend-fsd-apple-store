import { ref, computed, readonly } from 'vue'
import type { ModalContent, ModalOptions, ModalService } from '@/shared/services'

/** Создаёт стек модальных окон приложения. */
export function createModal(): ModalService {
  const dialogs = ref<ModalOptions[]>([])

  /** Возвращает верхнее окно только для чтения или null, если стек пуст. */
  function selected() {
    const last = dialogs.value.at(-1)
    if (!last) {
      return null
    }
    return readonly(last)
  }

  /**
   * Закрывает одно окно в стеке.
   * @param name - Имя окна. Без имени закрывается верхнее окно.
   */
  function close(name?: string) {
    if (name === undefined) {
      dialogs.value.pop()
      return
    }

    dialogs.value = dialogs.value.filter((dialog) => dialog.name !== name)
  }

  /**
   * Открывает окно поверх остальных, заменяя одноимённое.
   * @param name - Имя окна и заголовок по умолчанию.
   * @param options - Заголовок и текст окна.
   */
  function open(name: string, options?: ModalContent) {
    const title = options?.title ?? name
    const message = options?.message ?? ''
    close(name)
    dialogs.value.push({ name, title, message })
  }

  /** Закрывает все модальные окна. */
  function closeAll() {
    dialogs.value = []
  }

  const current = computed(selected)
  return { current, open, close, closeAll }
}
