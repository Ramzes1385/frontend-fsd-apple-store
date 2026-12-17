import { nextTick } from 'vue'
import { START_LOCATION } from 'vue-router'
import type { Router, NavigationHookAfter } from 'vue-router'

/**
 * Настраивает фокус при навигации и возвращает обработчик готовности страницы.
 * @param router - Маршрутизатор приложения.
 * @param waitForPage - Нужно ли ждать сигнала готовности новой страницы.
 */
export function createPageFocus(router: Router, waitForPage = false) {
  const history = router.options.history
  const targets = new Map<string, string>()
  let current = ''
  let target = ''
  let previous: Element | null = null

  /**
   * Сохраняет фокус предыдущей страницы и находит цель для текущей записи истории.
   * @param path - Путь открываемой страницы.
   */
  function remember(path: string) {
    const active = document.activeElement
    const position = history.state.position
    const key = typeof position === 'number' ? position + ':' + path : ''
    const saved = targets.get(key)
    targets.delete(key)

    if (current && current !== key && active?.id && active.id !== 'content') {
      targets.set(current, active.id)
    }

    current = key
    return saved
  }

  /** Переносит фокус к цели перехода, если пользователь ещё не сместил его. */
  function focusPage() {
    const id = target
    target = ''
    const active = document.activeElement
    const moved = active !== previous && active !== document.body
    previous = null
    if (!id || moved) {
      return
    }

    const content = document.getElementById('content')
    const element = document.getElementById(id) ?? content
    element?.focus({ preventScroll: true })
  }

  /**
   * Выбирает цель фокуса после успешного перехода по пути или якорю.
   * @param to - Целевой маршрут.
   * @param from - Предыдущий маршрут.
   * @param failure - Причина сбоя, если переход не состоялся.
   */
  const prepare: NavigationHookAfter = (to, from, failure) => {
    if (failure) {
      return
    }

    const saved = remember(to.path)
    const changed = to.path !== from.path
    const anchor = to.hash.slice(1)
    const newAnchor = anchor && to.hash !== from.hash
    if (from === START_LOCATION || (!changed && !newAnchor)) {
      return
    }

    previous = document.activeElement
    target = anchor || saved || 'content'
    if (!changed || !waitForPage) {
      void nextTick(focusPage)
    }
  }

  router.afterEach(prepare)
  return focusPage
}
