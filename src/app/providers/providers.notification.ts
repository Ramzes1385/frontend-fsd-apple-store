import { ref, readonly } from 'vue'
import type { Notice, NoticeKind, NotificationService } from '@/shared/services'

/** Создаёт список уведомлений с командами добавления и удаления. */
export function createNotification(): NotificationService {
  const notices = ref<Notice[]>([])
  const items = readonly(notices)
  let nextId = 1

  /**
   * Создаёт функцию отправки уведомлений заданного вида.
   * @param kind - Вид уведомлений.
   */
  function sender(kind: NoticeKind) {
    /**
     * Добавляет уведомление с уникальным идентификатором.
     * @param message - Текст уведомления.
     */
    function send(message: string) {
      const id = nextId
      nextId += 1
      notices.value.push({ id, kind, message })
    }

    return send
  }

  /**
   * Убирает уведомление из списка.
   * @param id - Идентификатор уведомления.
   */
  function dismiss(id: number) {
    notices.value = notices.value.filter((notice) => notice.id !== id)
  }

  const success = sender('success')
  const error = sender('error')
  const warning = sender('warning')
  const info = sender('info')

  return { items, success, error, warning, info, dismiss }
}
