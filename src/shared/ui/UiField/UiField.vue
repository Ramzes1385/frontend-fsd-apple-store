<template>
  <label class="ui-field">
    <span v-if="showLabel">{{ label }}</span>
    <input
      v-model="formatted"
      :class="{ 'ui-field__search': kind === 'search' }"
      class="field"
      :type="kind"
      :aria-label="label"
      :placeholder="kind === 'tel' ? '+7 (___) ___-__-__' : label"
      :aria-invalid="!!error"
      :aria-describedby="error ? errorId : undefined"
      :autocomplete="kind === 'tel' || kind === 'email' ? kind : 'off'"
      :maxlength="kind === 'tel' ? 18 : 180"
    />
    <span v-if="error" :id="errorId" class="ui-field__error" role="alert">{{ error }}</span>
  </label>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { useUiField } from './UiField.composable'
import type { UiFieldProps } from './UiField.types'
const props = withDefaults(defineProps<UiFieldProps>(), { kind: 'text' })
const model = defineModel<string>({ required: true })
const formatted = useUiField(props, model)
const errorId = useId()
</script>

<style scoped lang="scss" src="./UiField.scss"></style>
