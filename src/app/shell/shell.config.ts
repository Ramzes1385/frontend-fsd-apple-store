import { shellPresets } from './shell.presets'
import type { ShellOptions } from './shell.types'
import { DefaultSidebar } from '@/widgets/sidebars'
import { DefaultHeader, CompactHeader } from '@/widgets/headers'
import { DefaultFooter, CompactFooter } from '@/widgets/footers'
import { DefaultLayout, ContainerLayout, CenteredLayout } from '@/app/layouts'

const headers = { default: DefaultHeader, compact: CompactHeader }
const footers = { default: DefaultFooter, compact: CompactFooter }
const sidebars = { default: DefaultSidebar }
const layouts = { default: DefaultLayout, container: ContainerLayout, centered: CenteredLayout }

/**
 * Выбирает компоненты оболочки с учётом настроек страницы.
 * @param options - Вариант оболочки и переопределения её частей.
 */
export function resolveShell(options: ShellOptions) {
  const name = options.shell ?? 'default'
  const preset = shellPresets[name]
  const {
    header = preset.header,
    sidebar = preset.sidebar,
    footer = preset.footer,
    contentLayout = preset.contentLayout,
  } = options

  return {
    header: header ? headers[header] : null,
    sidebar: sidebar ? sidebars[sidebar] : null,
    footer: footer ? footers[footer] : null,
    contentLayout: layouts[contentLayout],
  }
}
