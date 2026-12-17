import { UiSelect } from '..'
import { it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет UiSelect при взаимодействии', async () => {
  const props = { label: 'Срок', options: ['6', '12'], modelValue: '6' }
  const wrapper = mount(UiSelect, { props })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('12')
  await wrapper.get('select').setValue('12')
  expect(wrapper.emitted('update:modelValue')).toEqual([['12']])
  assertAccessible(wrapper.element)
  wrapper.unmount()
})
