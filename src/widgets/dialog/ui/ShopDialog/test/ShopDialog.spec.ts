import { ShopDialog } from '..'
import { createPinia } from 'pinia'
import { useShopStore } from '@/entities/shop'
import { it, expect, vi, onTestFinished } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'
it('проверяет ShopDialog при взаимодействии', async () => {
  const prototype = HTMLDialogElement.prototype
  Object.defineProperty(prototype, 'showModal', { configurable: true, value: vi.fn() })
  onTestFinished(() => {
    Reflect.deleteProperty(prototype, 'showModal')
  })
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }
  const shop = useShopStore(pinia)
  shop.open('callback')
  const props = {}
  const wrapper = mount(ShopDialog, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('Закажите обратный звонок')
  await wrapper.get('form').trigger('submit')
  expect(wrapper.get('[role="alert"]').text()).toContain('телефон')
  assertAccessible(wrapper.element)
  wrapper.unmount()
})
