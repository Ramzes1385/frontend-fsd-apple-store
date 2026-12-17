<template>
  <Suspense :timeout="0">
    <slot />
    <template #fallback>
      <slot name="fallback">
        <p class="suspense-boundary ui-surface ui-surface_muted" role="status">{{ loadingText }}</p>
      </slot>
    </template>
  </Suspense>
</template>

<script setup lang="ts">
import type { SuspenseBoundaryProps } from './SuspenseBoundary.types'

withDefaults(defineProps<SuspenseBoundaryProps>(), {
  loadingText: 'Загрузка…',
})
</script>

<style scoped lang="scss" src="./SuspenseBoundary.scss"></style>
