import { ProductCard } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { useShopStore, products } from '@/entities/shop'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'
it('проверяет ProductCard при взаимодействии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }
  const shop = useShopStore(pinia)

  const props = { product: products[0]! }
  const wrapper = mount(ProductCard, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('Apple iPhone')
  await wrapper.get('.action').trigger('click')
  expect(shop.count).toBe(1)
  assertAccessible(wrapper.element)
  wrapper.unmount()
})
