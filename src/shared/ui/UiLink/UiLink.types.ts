import type { RouteLocationRaw } from 'vue-router'

interface RouteLink {
  to: RouteLocationRaw
  href?: never
  variant?: 'plain' | 'brand' | 'navigation'
}

interface AnchorLink {
  href: string
  to?: never
  variant?: 'plain' | 'skip'
}

export type UiLinkProps = RouteLink | AnchorLink
