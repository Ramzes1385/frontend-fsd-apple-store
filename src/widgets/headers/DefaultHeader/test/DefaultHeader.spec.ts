import { DefaultHeader } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет DefaultHeader при взаимодействии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const history = createMemoryHistory()
  const routes = [{ path: '/', component: { template: '<main/>' } }]
  const router = createRouter({ history, routes })
  const global = { plugins: [pinia, router], stubs: { RouterLink: RouterLinkStub } }

  const props = {}
  const wrapper = mount(DefaultHeader, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('Каталог товаров')
  await wrapper.get('.header__catalog').trigger('click')
  expect(wrapper.get('.header__panel').text()).toContain('iPad')
  assertAccessible(wrapper.element)
  wrapper.unmount()
})
