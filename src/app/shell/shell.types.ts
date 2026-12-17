type HeaderName = 'default' | 'compact'
type FooterName = 'default' | 'compact'
type SidebarName = 'default'
type LayoutName = 'default' | 'container' | 'centered'

interface ShellPreset {
  header: HeaderName | null
  sidebar: SidebarName | null
  footer: FooterName | null
  contentLayout: LayoutName
}

export interface ShellPresets {
  default: ShellPreset
  catalog: ShellPreset
  account: ShellPreset
  auth: ShellPreset
}

export type ShellName = 'default' | 'catalog' | 'account' | 'auth'

export interface ShellOverrides {
  header?: HeaderName | null
  sidebar?: SidebarName | null
  footer?: FooterName | null
  contentLayout?: LayoutName
}

export interface ShellOptions extends ShellOverrides {
  shell?: ShellName
}
