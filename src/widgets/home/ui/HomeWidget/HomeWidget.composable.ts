import { ref } from 'vue'
import { phoneSchema } from '@/shared/validation'
import { useShopStore, products } from '@/entities/shop'
const benefits = [
  {
    name: 'Акции и подарки',
    text: 'Постоянные акции, бонусы и скидки. Покупайте технику Apple по самым выгодным ценам',
    image: 'discount',
    url: '/catalog/sale',
  },
  {
    name: 'Доставим за 3 часа',
    text: 'Быстрая и бесплатная доставка по Москве. Доставим за 3 часа в день заказа. Также доступна быстрая доставка по всей России или самовывоз',
    image: 'delivery',
    url: '/info/delivery',
  },
  {
    name: 'Удобные способы оплаты',
    text: 'Наличными или картой при получении, оплата на сайте или в кредит',
    image: 'wallet',
    url: '/info/delivery',
  },
  {
    name: 'Покупка в кредит',
    text: 'Получите самое выгодное кредитное предложение от более чем 30 ведущих банков страны',
    image: 'bank',
    url: '/info/credit',
  },
  {
    name: 'Гарантия',
    text: 'Все товары, представленные в нашем сайте, имеют гарантию \nот нашего магазина или компании Apple',
    image: 'warranty',
    url: '/info/warranty',
  },
]
const copy =
  'Для тех, кто хочет приобрести новый телефон магазин Istoreapple.ru предлагает: \n \nНизкие цены на все виды устройств, недорогие аксессуары; \nОригинальные подарки бренда; \nНовая линейка смартфонов и проверенные старые модели; \nЛаконичный дизайн, большой выбор цветов и оттенков; \nВсе товары в каталоге есть в наличии и доступны для покупки в кредит и рассрочку; \nБыстрая доставка по Санкт-Петербургу и области; \nГарантия на все модели телефонов; \nВсе способы оплаты! \nТовары, представленные на официальном сайте Istoreapple.ru, сертифицированы. Мы занимаемся продажей айфонов с 2013 года. Вы всегда можете прочитать отзывы о покупке наших клиентов, позвонить в магазин и получить консультацию по любой модели Apple.'
const groups = [
  { name: 'Самое популярное', items: products.slice(0, 12) },
  { name: 'Новинки', items: products.slice(12, 20) },
]

/** Объединяет данные витрины и проверяет подписку. */
export function useHomeWidget() {
  const shop = useShopStore()
  const phone = ref('')
  const error = ref('')

  /** Проверяет номер и показывает результат подписки. */
  function subscribe() {
    if (!phoneSchema.isValidSync(phone.value)) {
      error.value = 'Введите телефон полностью'
      return
    }
    error.value = ''
    phone.value = ''
    shop.open('subscribe')
  }
  return { shop, groups, benefits, copy, phone, error, subscribe }
}
