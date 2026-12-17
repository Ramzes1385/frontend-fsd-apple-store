import { useShopStore, products } from '..'
import { it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
beforeEach(() => {
  localStorage.clear()
  const pinia = createPinia()
  setActivePinia(pinia)
})
it('пересчитывает корзину и исключает отсутствующий товар', () => {
  const shop = useShopStore()
  const first = products[0]!
  shop.change(first, 2)
  shop.change(products[7]!, 1)
  expect(shop.count).toBe(2)
  expect(shop.total).toBe(first.price * 2)
  shop.change(first, -2)
  expect(shop.lines).toHaveLength(0)
})
it('переключает избранное независимо от сравнения', () => {
  const shop = useShopStore()
  shop.toggle(shop.likes, '14')
  shop.toggle(shop.compare, '14')
  shop.toggle(shop.likes, '14')
  expect(shop.likes).toEqual([])
  expect(shop.compare).toEqual(['14'])
})
