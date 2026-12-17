<template>
  <footer class="compact-footer layout-container">
    <UiLink href="#app-top">{{ topLabel }}</UiLink>
  </footer>
</template>

<script setup lang="ts">
import { UiLink } from '@/shared/ui/UiLink'
import type { CompactFooterProps } from './CompactFooter.types'

withDefaults(defineProps<CompactFooterProps>(), {
  topLabel: 'Наверх',
})
</script>

<style scoped lang="scss" src="./CompactFooter.scss"></style>
