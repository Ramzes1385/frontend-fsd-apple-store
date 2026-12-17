import { ModalHost } from '..'
import { mount } from '@vue/test-utils'
import { useModal } from '@/shared/services'
import { AppProviders } from '@/app/providers'
import { h, nextTick, defineComponent } from 'vue'
import { expect, it, onTestFinished } from 'vitest'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('возвращает диалог под верхним окном и закрывает весь стек', async () => {
  /** Служит заглушкой до подключения сервиса модальных окон. */
  let closeAll = () => {}

  /** Связывает тестовую кнопку с сервисом модальных окон. */
  function setup() {
    const modal = useModal()
    closeAll = modal.closeAll

    /** Открывает подтверждение поверх окна помощи. */
    function open() {
      modal.open('help', { title: 'Помощь', message: 'Описание' })
      modal.open('confirm', { title: 'Подтверждение', message: 'Продолжить?' })
    }

    return () => h('button', { onClick: open }, 'Показать')
  }

  const trigger = defineComponent({ setup })
  const slots = { default: () => [h(trigger), h(ModalHost)] }
  const wrapper = mount(AppProviders, { slots, attachTo: document.body })
  onTestFinished(() => wrapper.unmount())
  const dialog = wrapper.get('dialog')
  const element = dialog.element

  element.showModal = () => {
    element.open = true
  }

  element.close = () => {
    element.open = false
  }

  const button = wrapper.get('button')
  button.element.focus()
  await button.trigger('click')
  expect(dialog.text()).toContain('Подтверждение')
  assertAccessible(wrapper.element)
  const close = dialog.get('button')
  expect(document.activeElement).toBe(close.element)
  close.element.blur()
  await close.trigger('click')
  expect(dialog.text()).toContain('Помощь')
  expect(element.open).toBe(true)
  expect(document.activeElement).toBe(dialog.get('button').element)
  assertAccessible(wrapper.element)

  closeAll()
  await nextTick()
  expect(element.open).toBe(false)
  expect(document.activeElement).toBe(button.element)
})
