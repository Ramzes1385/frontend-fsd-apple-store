import { HomeWidget } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет HomeWidget при взаимодействии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }

  const props = {}
  const wrapper = mount(HomeWidget, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('купить iPhone в Москве')
  await wrapper.get('form').trigger('submit')
  expect(wrapper.text()).toContain('Введите телефон полностью')
  const form = wrapper.get('form')
  assertAccessible(form.element)
  wrapper.unmount()
})
