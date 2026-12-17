import { RouteNames, createAppRouter } from '../index'
import { it, vi, expect, afterEach, beforeEach } from 'vitest'

const page = { template: '<main />' }

beforeEach(() => {
  const scroll = vi.fn()
  vi.stubGlobal('scrollTo', scroll)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

it('дожидается проверки родителя перед проверками дочерней страницы', async () => {
  const router = createAppRouter()
  const order: string[] = []

  /** Записывает завершение асинхронной проверки родительского маршрута. */
  async function checkParent() {
    await Promise.resolve()
    order.push('parent')
  }

  /** Записывает вызов дочерней проверки и разрешает переход. */
  function checkChild() {
    order.push('child')
    return true
  }

  const child = {
    name: 'child',
    path: ':id',
    component: page,
    meta: { middleware: [checkChild, checkParent] },
  }

  const parent = {
    name: 'parent',
    path: '/parent',
    meta: { middleware: checkParent },
    children: [child],
  }

  router.addRoute(parent)

  await router.push({ name: 'child', params: { id: 'one' } })
  expect(order).toEqual(['parent', 'child'])
  await router.push({ name: 'child', params: { id: 'two' } })
  expect(order).toEqual(['parent', 'child', 'parent', 'child'])
})

it('останавливает переход до загрузки страницы', async () => {
  const router = createAppRouter()
  const later = vi.fn()
  const loadPage = vi.fn(async () => page)

  /** Отменяет переход до загрузки страницы. */
  const stop = () => false

  const blocked = {
    name: 'blocked',
    path: '/blocked',
    component: loadPage,
    meta: { middleware: [stop, later] },
  }

  router.addRoute(blocked)

  await router.push({ name: RouteNames.Home })
  await router.push({ name: 'blocked' })
  const current = router.currentRoute.value
  expect(current.name).toBe(RouteNames.Home)
  expect(later).not.toHaveBeenCalled()
  expect(loadPage).not.toHaveBeenCalled()
})

it('перенаправляет по имени и пропускает оставшиеся проверки', async () => {
  const router = createAppRouter()
  const later = vi.fn()

  /** Перенаправляет на главную страницу по имени маршрута. */
  const home = () => ({ name: RouteNames.Home })

  const legacy = {
    name: 'legacy',
    path: '/legacy',
    component: page,
    meta: { middleware: [home, later] },
  }

  router.addRoute(legacy)

  await router.push({ name: 'legacy' })
  const current = router.currentRoute.value
  expect(current.name).toBe(RouteNames.Home)
  expect(later).not.toHaveBeenCalled()
})

it('сообщает об ошибке в имени проверки', async () => {
  const router = createAppRouter()
  const onError = vi.fn()
  router.onError(onError)
  const unknown = {
    name: 'unknown',
    path: '/unknown',
    component: page,
    meta: { middleware: 'missing-check' },
  }

  router.addRoute(unknown)

  const transition = router.push({ name: 'unknown' })
  await expect(transition).rejects.toThrow('missing-check')
})
