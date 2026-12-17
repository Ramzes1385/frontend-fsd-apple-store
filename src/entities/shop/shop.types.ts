import type { IconId } from '@/shared/ui'
export interface Product {
  memory: string
  id: string
  name: string
  price: number
  old: number
  image: string
  available: boolean
  category: string
}
export interface Category {
  name: string
  icon: IconId
}
export type DialogName =
  | ''
  | 'callback'
  | 'credit'
  | 'trade'
  | 'lower'
  | 'notify'
  | 'quick'
  | 'added'
  | 'cart'
  | 'order'
  | 'done'
  | 'city'
  | 'subscribe'
export interface Quantities {
  [key: string]: number
}
export interface CartLine {
  product: Product
  quantity: number
}
