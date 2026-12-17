<template>
  <button
    :class="{
      'ui-button motion-action': variant !== 'plain',
      'ui-button_quiet': variant === 'quiet' || variant === 'switch',
    }"
    :type="type"
    :disabled="disabled || busy"
    :aria-busy="busy || undefined"
  >
    <slot>{{ label }}</slot>
    <span v-if="variant === 'switch'" class="ui-button__track" aria-hidden="true"></span>
    <UiIcon v-if="icon" class="ui-button__icon" :name="icon" />
  </button>
</template>

<script setup lang="ts">
import { UiIcon } from '../UiIcon'
import type { UiButtonProps } from './UiButton.types'

withDefaults(defineProps<UiButtonProps>(), {
  type: 'button',
  variant: 'solid',
})
</script>

<style scoped lang="scss" src="./UiButton.scss"></style>
