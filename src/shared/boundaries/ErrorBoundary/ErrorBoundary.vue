<template>
  <slot v-if="message" name="fallback" :message="message" :retry="retry">
    <div class="error-boundary ui-surface">
      <p role="alert">{{ message }}</p>
      <UiButton label="Повторить" @click="retry" />
    </div>
  </slot>
  <slot v-else />
</template>

<script setup lang="ts">
import { UiButton } from '@/shared/ui/UiButton'
import { useErrorBoundary } from './ErrorBoundary.composable'
import type { ErrorBoundaryProps } from './ErrorBoundary.types'

const props = defineProps<ErrorBoundaryProps>()
const { message, retry } = useErrorBoundary(props)
</script>

<style scoped lang="scss" src="./ErrorBoundary.scss"></style>
