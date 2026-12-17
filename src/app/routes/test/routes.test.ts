import { it, expect } from 'vitest'
import { RouteNames, RoutePaths, createAppRouter } from '../index'

it('задаёт адрес для каждого раздела', () => {
  const names = Object.keys(RouteNames)
  const paths = Object.keys(RoutePaths)
  names.sort()
  paths.sort()

  expect(paths).toEqual(names)
})

it('открывает главную страницу по имени и по адресу', async () => {
  const router = createAppRouter()
  const home = router.resolve(RoutePaths.Home)
  expect(home.name).toBe(RouteNames.Home)

  await router.push({ name: RouteNames.Home })
  const current = router.currentRoute.value
  expect(current.path).toBe('/')
})
