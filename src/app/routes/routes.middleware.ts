import type { Router } from 'vue-router'
import type { Route, MiddlewareEntry } from './routes.define'
import { getGlobalChecks, loadNamedCheck } from './middleware'

/**
 * Собирает проверки маршрута от родительской страницы к дочерней.
 * @param route - Целевой маршрут.
 */
function getPageChecks(route: Route) {
  const checks: MiddlewareEntry[] = []

  for (const record of route.matched) {
    const entry = record.meta.middleware

    if (entry === undefined) {
      continue
    }

    if (Array.isArray(entry)) {
      checks.push(...entry)
    } else {
      checks.push(entry)
    }
  }

  return checks
}

/**
 * Находит проверку по имени или возвращает переданную функцию.
 * @param entry - Имя или функция проверки.
 */
async function resolveCheck(entry: MiddlewareEntry) {
  if (typeof entry === 'string') {
    return loadNamedCheck(entry)
  }

  return entry
}

/**
 * Подключает глобальные и страничные проверки перед переходом.
 * @param router - Маршрутизатор приложения.
 */
export function registerMiddleware(router: Router) {
  const globalChecks = getGlobalChecks()
  let navigation = 0

  /**
   * Останавливает цепочку проверок при отмене, перенаправлении или новом переходе.
   * @param to - Целевой маршрут.
   * @param from - Исходный маршрут.
   */
  async function checkNavigation(to: Route, from: Route) {
    navigation += 1
    const current = navigation
    const pageChecks = getPageChecks(to)
    const allChecks = [...globalChecks, ...pageChecks]
    const uniqueChecks = new Set(allChecks)

    for (const entry of uniqueChecks) {
      const check = await resolveCheck(entry)

      if (current !== navigation) {
        return
      }

      const result = await check(to, from)

      if (current !== navigation) {
        return
      }

      if (result !== undefined && result !== true) {
        return result
      }
    }
  }

  router.beforeEach(checkNavigation)
}
