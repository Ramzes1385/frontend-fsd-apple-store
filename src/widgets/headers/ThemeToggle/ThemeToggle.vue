<template>
  <UiButton
    class="theme-toggle"
    variant="switch"
    :label="label"
    :aria-pressed="dark"
    @click="toggle"
  />
</template>

<script setup lang="ts">
import { UiButton } from '@/shared/ui/UiButton'
import { useThemeToggle } from './ThemeToggle.composable'
import type { ThemeToggleProps } from './ThemeToggle.types'

withDefaults(defineProps<ThemeToggleProps>(), {
  label: 'Тёмная тема',
})

const { dark, toggle } = useThemeToggle()
</script>

<style scoped lang="scss" src="./ThemeToggle.scss"></style>
