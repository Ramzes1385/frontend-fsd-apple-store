export interface SidebarLink {
  label: string
  to: string
}

export interface DefaultSidebarProps {
  links?: SidebarLink[]
}
