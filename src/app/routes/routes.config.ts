import { routes } from './routes.list'
import { scrollBehavior } from './routes.scroll'
import { createPageFocus } from './routes.focus'
import { registerMiddleware } from './routes.middleware'
import { createRouter, createWebHistory } from 'vue-router'

/** Создаёт маршрутизатор с проверками переходов, прокруткой и управлением фокусом. */
export function createAppRouter() {
  const base = import.meta.env.BASE_URL
  const history = createWebHistory(base)
  const options = { history, routes, scrollBehavior }
  const router = createRouter(options)

  registerMiddleware(router)
  createPageFocus(router)
  return router
}
