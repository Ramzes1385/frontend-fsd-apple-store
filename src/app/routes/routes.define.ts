import type { ShellOptions } from '@/app/shell'
import type { RouteLocationNormalized, NavigationGuardReturn } from 'vue-router'

export type Route = RouteLocationNormalized
type Result = NavigationGuardReturn | Promise<NavigationGuardReturn>

export type RouteMiddleware = (to: Route, from: Route) => Result
export type MiddlewareEntry = string | RouteMiddleware

declare module 'vue-router' {
  interface RouteMeta extends ShellOptions {
    middleware?: MiddlewareEntry | MiddlewareEntry[]
  }
}

/**
 * Задаёт типы параметров и результата проверки перехода.
 * @param check - Проверка маршрута перед переходом.
 */
export function defineRouteMiddleware(check: RouteMiddleware) {
  return check
}
