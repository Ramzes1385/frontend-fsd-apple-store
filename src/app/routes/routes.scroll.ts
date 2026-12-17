import { START_LOCATION } from 'vue-router'
import type { RouterScrollBehavior } from 'vue-router'

/**
 * Выбирает сохранённую позицию, якорь или начало новой страницы для прокрутки.
 * @param to - Целевой маршрут.
 * @param from - Исходный маршрут.
 * @param savedPosition - Позиция прокрутки из истории браузера.
 */
export const scrollBehavior: RouterScrollBehavior = (to, from, savedPosition) => {
  const changed = from !== START_LOCATION && to.path !== from.path

  if (savedPosition) {
    return savedPosition
  }

  if (to.hash) {
    return { el: to.hash }
  }

  if (changed) {
    return { left: 0, top: 0 }
  }

  return false
}
