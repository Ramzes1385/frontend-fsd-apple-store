import { useModal } from '@/shared/services'
import { useId, watch, onMounted, useTemplateRef, onBeforeUnmount } from 'vue'

/** Синхронизирует модальное окно с состоянием приложения и управляет фокусом. */
export function useModalHost() {
  const { current, close } = useModal()
  const dialog = useTemplateRef<HTMLDialogElement>('dialog')
  const titleId = useId()
  const messageId = useId()
  let previousFocus: HTMLElement | null = null

  /** Закрывает текущее модальное окно. */
  function closeModal() {
    close()
  }

  /** Закрывает диалог и возвращает фокус предыдущему элементу. */
  function restoreFocus() {
    dialog.value?.close()
    previousFocus?.focus()
    previousFocus = null
  }

  /** Показывает активный диалог с фокусом на кнопке закрытия или скрывает его. */
  function syncModal() {
    const element = dialog.value
    if (!element) {
      return
    }

    if (!current.value) {
      if (element.open) {
        restoreFocus()
      }
      return
    }

    if (!element.open) {
      const focused = document.activeElement
      previousFocus = focused instanceof HTMLElement ? focused : null
      element.showModal()
    }

    const closeButton = element.querySelector<HTMLElement>('[autofocus]')
    closeButton?.focus()
  }

  onMounted(syncModal)
  watch(current, syncModal, { flush: 'post' })
  onBeforeUnmount(() => {
    if (dialog.value?.open) {
      restoreFocus()
    }
  })

  return { current, titleId, messageId, closeModal }
}
