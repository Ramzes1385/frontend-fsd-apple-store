import type { ShellPresets } from './shell.types'

export const shellPresets: ShellPresets = {
  default: {
    header: 'default',
    sidebar: null,
    footer: 'default',
    contentLayout: 'default',
  },
  catalog: {
    header: 'default',
    sidebar: 'default',
    footer: 'default',
    contentLayout: 'container',
  },
  account: {
    header: 'compact',
    sidebar: 'default',
    footer: 'compact',
    contentLayout: 'container',
  },
  auth: {
    header: null,
    sidebar: null,
    footer: null,
    contentLayout: 'centered',
  },
}
