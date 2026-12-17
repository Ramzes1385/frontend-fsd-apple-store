<template>
  <div role="status">
    <span v-if="active" class="loader-host ui-surface ui-surface_loading">{{ loadingText }}</span>
  </div>
</template>

<script setup lang="ts">
import { useLoader } from '@/shared/services'
import type { LoaderHostProps } from './LoaderHost.types'

withDefaults(defineProps<LoaderHostProps>(), {
  loadingText: 'Загрузка…',
})

const { active } = useLoader()
</script>

<style scoped lang="scss" src="./LoaderHost.scss"></style>
