import type { IconId } from '../UiIcon'

export interface UiButtonProps {
  label?: string
  icon?: IconId
  type?: 'button' | 'submit' | 'reset'
  variant?: 'plain' | 'solid' | 'quiet' | 'switch'
  disabled?: boolean
  busy?: boolean
}
