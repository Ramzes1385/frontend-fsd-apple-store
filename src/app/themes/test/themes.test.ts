import { createTheme } from '..'
import { mount } from '@vue/test-utils'
import { h, defineComponent } from 'vue'
import { it, vi, expect, afterEach } from 'vitest'

/** Создаёт сервис темы внутри тестового компонента. */
function setup() {
  const theme = createTheme()

  /** Выводит кнопку с названием текущей темы. */
  function render() {
    return h('button', { onClick: theme.toggle }, theme.current.value)
  }

  return render
}

const scope = defineComponent({ setup })

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

it('сохраняет выбор между запусками и применяет тему ко всему документу', async () => {
  const first = mount(scope)
  await first.trigger('click')
  expect(first.text()).toBe('dark')
  expect(document.documentElement.dataset.theme).toBe('dark')
  first.unmount()

  const second = mount(scope)
  expect(document.documentElement.dataset.theme).toBe('dark')
  await second.trigger('click')
  expect(second.text()).toBe('light')
  expect(document.documentElement.dataset.theme).toBe('light')
  second.unmount()
})

it('позволяет переключать тему при закрытом доступе к хранилищу', async () => {
  /** Имитирует отказ в доступе к хранилищу браузера. */
  function denied(): never {
    throw new Error('Недоступно')
  }

  const storage = vi.spyOn(window, 'localStorage', 'get')
  storage.mockImplementation(denied)
  const wrapper = mount(scope)
  await wrapper.trigger('click')
  expect(wrapper.text()).toBe('dark')
  wrapper.unmount()
})
