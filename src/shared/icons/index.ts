import { spriteUrl } from './generated'
import type { IconId } from './generated'

export type { IconId }
export type { IconName } from './icons.types'

/**
 * Формирует ссылку на символ в SVG-спрайте.
 * @param name - Имя иконки без префикса.
 */
export function iconHref(name: IconId): string {
  return `${spriteUrl}#icon-${name}`
}

export const icons = {
  close: iconHref('close'),
  chevronRight: iconHref('chevron-right'),
}
