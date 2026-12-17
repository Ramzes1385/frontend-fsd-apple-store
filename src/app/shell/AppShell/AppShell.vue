<template>
  <div id="app-top" class="app-shell" tabindex="-1">
    <UiLink v-if="parts.header || parts.sidebar" href="#content" variant="skip">
      Перейти к содержимому
    </UiLink>
    <component :is="parts.header" v-if="parts.header" />
    <div
      class="app-shell__body"
      :class="{ 'app-shell__body_sidebar layout-container': parts.sidebar }"
    >
      <component :is="parts.sidebar" v-if="parts.sidebar" />
      <component :is="parts.contentLayout" id="content" class="app-shell__content" tabindex="-1">
        <slot />
      </component>
    </div>
    <component :is="parts.footer" v-if="parts.footer" />
  </div>
</template>

<script setup lang="ts">
import { UiLink } from '@/shared/ui/UiLink'
import { useAppShell } from './AppShell.composable'
import type { AppShellProps } from './AppShell.types'

const props = defineProps<AppShellProps>()
const parts = useAppShell(props)
</script>

<style scoped lang="scss" src="./AppShell.scss"></style>
