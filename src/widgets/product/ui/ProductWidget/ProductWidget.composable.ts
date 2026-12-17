import { computed } from 'vue'
import { products, useShopStore } from '@/entities/shop'
import type { ProductWidgetProps } from './ProductWidget.types'

/**
 * Находит устройство и его варианты памяти.
 * @param props - Идентификатор из адреса карточки.
 */
export function useProductWidget(props: ProductWidgetProps) {
  const shop = useShopStore()
  const item = computed(() => products.find((model) => model.id === props.slug))
  const variants = computed(() => {
    const prefix = props.slug.replace(/-\d+$/, '')
    return products.filter((model) => model.id.replace(/-\d+$/, '') === prefix)
  })
  const label = computed(() => {
    if (!item.value?.available) return 'Сообщить о поступлении'
    return shop.quantities[props.slug] ? 'В корзине' : 'В корзину'
  })
  const similar = computed(() => {
    const others = products.filter((model) => model.id !== props.slug)
    return others.slice(0, 4)
  })
  return { shop, item, label, variants, similar }
}
