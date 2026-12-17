<template>
  <dialog
    ref="dialog"
    class="modal-host ui-surface"
    :aria-labelledby="current ? titleId : undefined"
    :aria-describedby="current?.message ? messageId : undefined"
    @cancel.prevent="closeModal"
  >
    <template v-if="current">
      <h2 :id="titleId" class="modal-host__title">{{ current.title }}</h2>
      <p :id="messageId" class="modal-host__message">{{ current.message }}</p>
      <UiButton class="modal-host__close" autofocus :label="closeLabel" @click="closeModal" />
    </template>
  </dialog>
</template>

<script setup lang="ts">
import { UiButton } from '@/shared/ui/UiButton'
import { useModalHost } from './ModalHost.composable'
import type { ModalHostProps } from './ModalHost.types'

withDefaults(defineProps<ModalHostProps>(), {
  closeLabel: 'Закрыть',
})

const { current, titleId, messageId, closeModal } = useModalHost()
</script>

<style scoped lang="scss" src="./ModalHost.scss"></style>
