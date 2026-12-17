export interface UiFieldProps {
  label: string
  kind?: 'search' | 'tel' | 'text' | 'email' | 'url'
  error?: string
  showLabel?: boolean
}
