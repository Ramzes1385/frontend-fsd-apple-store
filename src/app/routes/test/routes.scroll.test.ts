import { it, expect } from 'vitest'
import { createAppRouter } from '../index'
import { START_LOCATION } from 'vue-router'

it('возвращает позицию истории и сохраняет прокрутку при фильтрации', () => {
  const router = createAppRouter()
  const scrollBehavior = router.options.scrollBehavior
  if (!scrollBehavior) {
    throw new Error('В роутере не задана прокрутка')
  }

  const home = { ...START_LOCATION, path: '/' }
  const filtered = { ...home, query: { sort: 'date' } }
  const anchored = { ...home, hash: '#content' }
  const next = { ...home, path: '/projects' }
  const saved = { left: 0, top: 320 }

  expect(scrollBehavior(filtered, home, null)).toBe(false)
  expect(scrollBehavior(anchored, home, null)).toEqual({ el: '#content' })
  expect(scrollBehavior(next, home, null)).toEqual({ left: 0, top: 0 })
  expect(scrollBehavior(home, next, saved)).toBe(saved)
})
