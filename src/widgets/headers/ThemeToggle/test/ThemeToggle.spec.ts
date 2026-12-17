import { ref } from 'vue'
import { ThemeToggle } from '..'
import { it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'
import { themeKey, type ThemeName, type ThemeService } from '@/shared/services'

it('сообщает об изменении темы, сохраняя имя кнопки', async () => {
  const current = ref<ThemeName>('light')

  /**
   * Меняет тему в тестовом сервисе.
   * @param value - Новая тема.
   */
  function set(value: ThemeName) {
    current.value = value
  }

  /** Переключает светлую и тёмную темы при нажатии кнопки. */
  function toggle() {
    set(current.value === 'dark' ? 'light' : 'dark')
  }

  const theme: ThemeService = { current, set, toggle }
  const provide = { [themeKey]: theme }
  const wrapper = mount(ThemeToggle, { global: { provide } })
  const button = wrapper.get('button')

  expect(button.attributes('type')).toBe('button')
  expect(button.text()).toBe('Тёмная тема')
  expect(button.attributes('aria-pressed')).toBe('false')
  assertAccessible(wrapper.element)

  await button.trigger('click')
  expect(current.value).toBe('dark')
  expect(button.text()).toBe('Тёмная тема')
  expect(button.attributes('aria-pressed')).toBe('true')
  assertAccessible(wrapper.element)
})
