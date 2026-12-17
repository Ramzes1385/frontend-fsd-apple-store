import { UiField } from '..'
import { it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет UiField при взаимодействии', async () => {
  const props = { label: 'Телефон', modelValue: '', kind: 'tel' as const }
  const wrapper = mount(UiField, { props })
  assertAccessible(wrapper.element)

  const field = wrapper.get('input')
  await field.setValue('89991234567')
  expect(wrapper.emitted('update:modelValue')).toEqual([['+7 (999) 123-45-67']])
  await wrapper.setProps({ error: 'Укажите телефон' })
  expect(field.attributes('aria-label')).toBe('Телефон')
  expect(field.attributes('aria-describedby')).toBe(wrapper.get('[role="alert"]').attributes('id'))
  expect(wrapper.text()).toContain('Укажите телефон')
  assertAccessible(wrapper.element)
  wrapper.unmount()
})
