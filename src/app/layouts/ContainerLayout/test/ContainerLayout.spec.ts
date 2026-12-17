import { it, expect } from 'vitest'
import { ContainerLayout } from '..'
import { mount } from '@vue/test-utils'

it('сохраняет содержимое страницы и единственную область main', () => {
  const slots = { default: '<main>Список проектов</main>' }
  const wrapper = mount(ContainerLayout, { slots })
  const regions = wrapper.findAll('main')

  expect(regions).toHaveLength(1)
  expect(wrapper.text()).toBe('Список проектов')
})
