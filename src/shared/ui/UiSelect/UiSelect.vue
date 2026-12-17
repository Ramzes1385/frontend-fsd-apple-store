<template>
  <label class="ui-select"
    >{{ label
    }}<select :aria-label="label" v-model="model" class="field">
      <option v-for="value in options" :key="value">{{ value }}</option>
    </select></label
  >
</template>

<script setup lang="ts">
import type { UiSelectProps } from './UiSelect.types'
defineProps<UiSelectProps>()
const model = defineModel<string>({ required: true })
</script>

<style scoped lang="scss" src="./UiSelect.scss"></style>
