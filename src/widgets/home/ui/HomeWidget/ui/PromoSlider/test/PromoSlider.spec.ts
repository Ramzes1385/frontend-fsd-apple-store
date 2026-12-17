import { PromoSlider } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет PromoSlider при взаимодействии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }

  const props = {}
  const wrapper = mount(PromoSlider, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('подробнее')
  await wrapper.get('[aria-label="Следующее предложение"]').trigger('click')
  expect(wrapper.text()).toContain('iPhone 14 Pro Max')
  assertAccessible(wrapper.element)
  wrapper.unmount()
})
