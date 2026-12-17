<template>
  <header class="compact-header layout-container layout-row">
    <UiLink to="/">{{ homeLabel }}</UiLink>
    <ThemeToggle />
  </header>
</template>

<script setup lang="ts">
import { UiLink } from '@/shared/ui/UiLink'
import { ThemeToggle } from '../ThemeToggle'
import type { CompactHeaderProps } from './CompactHeader.types'

withDefaults(defineProps<CompactHeaderProps>(), {
  homeLabel: 'На главную',
})
</script>

<style scoped lang="scss" src="./CompactHeader.scss"></style>
