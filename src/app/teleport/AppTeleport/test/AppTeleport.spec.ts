import { AppTeleport } from '..'
import { mount } from '@vue/test-utils'
import { AppProviders } from '@/app/providers'
import { h, nextTick, defineComponent } from 'vue'
import { expect, it, onTestFinished } from 'vitest'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'
import { renderToString, type SSRContext } from 'vue/server-renderer'
import { useLoader, useModal, useNotification } from '@/shared/services'

/** Монтирует тестовый компонент с общим контейнером для диалога, загрузки и уведомлений. */
function mountLayer() {
  const target = document.createElement('div')
  target.id = 'teleports'
  document.body.append(target)

  /** Служит заглушкой до запуска операции загрузки. */
  let finish = () => {}

  /** Связывает кнопку с сервисами диалога, уведомлений и загрузки. */
  function setup() {
    const modal = useModal()
    const loader = useLoader()
    const notifications = useNotification()

    /** Открывает диалог, показывает уведомление и запускает загрузку. */
    function open() {
      modal.open('help', { title: 'Помощь', message: 'Описание' })
      notifications.success('Сохранено')
      const task = loader.start()
      finish = task.finish
    }

    return () => h('button', { onClick: open }, 'Открыть')
  }

  const trigger = defineComponent({ setup })
  const slots = { default: () => [h(trigger), h(AppTeleport)] }
  const wrapper = mount(AppProviders, { attachTo: document.body, slots })
  onTestFinished(() => {
    wrapper.unmount()
    target.remove()
  })

  const dialog = target.querySelector('dialog')
  if (!dialog) {
    throw new Error('Нет диалога')
  }

  dialog.showModal = () => {
    dialog.open = true
  }

  dialog.close = () => {
    dialog.open = false
  }

  const button = wrapper.get('button')
  return {
    target,
    button,
    dialog,

    /** Завершает загрузку, запущенную последним нажатием кнопки. */
    complete: () => finish(),
  }
}

it('открывает диалог, обрабатывает Escape и возвращает фокус', async () => {
  const { button, dialog, target } = mountLayer()
  button.element.focus()
  await button.trigger('click')
  assertAccessible(target)
  expect(dialog.open).toBe(true)
  expect(dialog.textContent).toContain('Помощь')
  const close = dialog.querySelector('button')
  expect(document.activeElement).toBe(close)

  const cancel = new Event('cancel', { cancelable: true })
  dialog.dispatchEvent(cancel)
  await nextTick()
  expect(dialog.open).toBe(false)
  expect(document.activeElement).toBe(button.element)
})

it('закрывает диалог, снимает индикатор и удаляет уведомление', async () => {
  const { target, button, dialog, complete } = mountLayer()
  await button.trigger('click')
  const close = dialog.querySelector('button')
  if (!close) {
    throw new Error('Нет кнопки закрытия')
  }
  close.click()
  await nextTick()
  expect(dialog.open).toBe(false)
  expect(target.textContent).toContain('Загрузка')
  const notices = target.querySelector('[aria-live="polite"]')
  expect(notices?.textContent).toContain('Сохранено')
  const dismiss = notices?.querySelector('button')
  if (!dismiss) {
    throw new Error('Нет кнопки уведомления')
  }

  dismiss.click()
  complete()
  await nextTick()
  expect(target.textContent).not.toContain('Сохранено')
  expect(target.textContent).not.toContain('Загрузка')
  assertAccessible(target)
})

it('передаёт все три контейнера в штатную цель SSR', async () => {
  const context: SSRContext = {}
  const slots = { default: () => h(AppTeleport) }
  const app = h(AppProviders, null, slots)
  await renderToString(app, context)

  const markup = context.teleports?.['#teleports']
  expect(markup).toContain('<dialog')
  expect(markup).toContain('role="status"')
  expect(markup).toContain('aria-live="polite"')
})
