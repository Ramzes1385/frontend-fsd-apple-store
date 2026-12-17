import { computed } from 'vue'
import { useShopStore, links } from '@/entities/shop'
import type { InfoWidgetProps } from './InfoWidget.types'
const content = [
  {
    slug: 'warranty',
    title: 'Гарантия 1 год',
    text: 'Сохраните чек и серийный номер устройства. Для диагностики обратитесь в магазин на улице Барклая. Перед передачей телефона сохраните резервную копию данных.',
  },
  {
    slug: 'refund',
    title: 'Как оформить возврат',
    text: 'Свяжитесь с магазином, укажите номер заказа и расскажите о причине возврата. Подготовьте устройство, комплект поставки и подтверждение покупки.',
  },
  {
    slug: 'delivery',
    title: 'Доставим за 3 часа',
    text: 'Курьер доставит заказ по Москве бесплатно. Для самовывоза выберите магазин на ул. Барклая, 8. Мы работаем ежедневно с 10:00 до 21:00.',
  },
  {
    slug: 'delivery',
    title: 'Оплата при получении',
    text: 'Перед оплатой проверьте устройство и комплект. Выберите наличные или банковскую карту при оформлении.',
  },
  {
    slug: 'credit',
    title: 'Покупка в кредит',
    text: 'Откройте карточку товара и нажмите «Купить в кредит». Выберите банк и срок, чтобы увидеть расчёт без учёта процентов. Окончательные условия определяет банк.',
  },
]
const reviews = [
  {
    name: 'Анна · iPhone 14',
    text: 'Забрала телефон в магазине на Барклая. На месте проверили камеру и помогли перенести фотографии.',
  },
  {
    name: 'Михаил · iPhone 13 Pro',
    text: 'Заказал доставку утром. Курьер заранее позвонил, привёз к обеду.',
  },
]

/**
 * Выбирает материалы справочного раздела.
 * @param props - Адрес раздела магазина.
 */
export function useInfoWidget(props: InfoWidgetProps) {
  const shop = useShopStore()
  const title = computed(() => {
    const link = links.find((item) => item.url === '/info/' + props.slug)
    return link?.name ?? 'Раздел не найден'
  })
  const parts = computed(() => content.filter((part) => part.slug === props.slug))
  return { shop, title, parts, reviews }
}
