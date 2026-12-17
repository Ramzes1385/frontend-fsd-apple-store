import { CompactFooter } from '..'
import { it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

it('возвращает пользователя в начало страницы', () => {
  const stubs = { RouterLink: true }
  const global = { stubs }
  const wrapper = mount(CompactFooter, { global })
  const link = wrapper.get('footer a')

  expect(link.text()).toBe('Наверх')
  expect(link.attributes('href')).toBe('#app-top')
})
