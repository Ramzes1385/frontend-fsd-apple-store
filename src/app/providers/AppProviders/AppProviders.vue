<template>
  <div class="app-providers">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { useAppProviders } from './AppProviders.composable'
import type { AppProvidersProps } from './AppProviders.types'

const props = defineProps<AppProvidersProps>()
useAppProviders(props)
</script>

<style scoped lang="scss" src="./AppProviders.scss"></style>
