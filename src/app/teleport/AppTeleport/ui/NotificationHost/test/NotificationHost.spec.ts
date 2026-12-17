import { NotificationHost } from '..'
import { mount } from '@vue/test-utils'
import { h, defineComponent } from 'vue'
import { AppProviders } from '@/app/providers'
import { useNotification } from '@/shared/services'
import { expect, it, onTestFinished } from 'vitest'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('озвучивает сообщения и закрывает только выбранное уведомление', async () => {
  /** Показывает два уведомления для проверки удаления одного из них. */
  function setup() {
    const notices = useNotification()
    notices.info('Первая запись')
    notices.error('Ошибка сохранения')
    return () => h(NotificationHost)
  }

  const page = defineComponent({ setup })
  const slots = { default: page }
  const wrapper = mount(AppProviders, { slots })
  onTestFinished(() => wrapper.unmount())
  const region = wrapper.get('[aria-live="polite"]')
  expect(region.text()).toContain('Информация')
  assertAccessible(region.element)
  const dismiss = region.get('[aria-label*="Первая запись"]')
  await dismiss.trigger('click')

  expect(region.text()).not.toContain('Первая запись')
  expect(region.text()).not.toContain('Информация')
  expect(region.text()).toContain('Ошибка сохранения')
  assertAccessible(region.element)
})
