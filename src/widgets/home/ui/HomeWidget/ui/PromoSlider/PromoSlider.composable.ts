import { computed, ref } from 'vue'
import { products } from '@/entities/shop'
import type { PromoSliderProps } from './PromoSlider.types'

/**
 * Переключает предложения стрелками и свайпом.
 * @param props - Первоначальное состояние слайдера.
 */
export function usePromoSlider(props: PromoSliderProps) {
  const second = ref(props.showPro ?? false)
  const slide = computed(() => (second.value ? products[0]! : products[2]!))
  let origin = 0

  /** Показывает соседнее предложение. */
  function toggle() {
    second.value = !second.value
  }

  /**
   * Запоминает начальную точку касания.
   * @param event - Начало жеста.
   */
  function start(event: TouchEvent) {
    origin = event.touches[0]?.clientX ?? 0
  }

  /**
   * Завершает горизонтальный жест.
   * @param event - Конец касания.
   */
  function finish(event: TouchEvent) {
    const delta = (event.changedTouches[0]?.clientX ?? origin) - origin
    if (Math.abs(delta) > 50) {
      toggle()
    }
  }
  return { second, slide, toggle, start, finish }
}
