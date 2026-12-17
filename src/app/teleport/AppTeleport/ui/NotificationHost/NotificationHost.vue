<template>
  <div class="notification-host" role="region" :aria-label="label" aria-live="polite">
    <div
      v-for="item in items"
      :key="item.id"
      class="notification-host__notice ui-surface ui-surface_notice"
      :class="{ 'ui-surface_error': item.kind === 'error' }"
    >
      <div class="notification-host__content">
        <strong>{{ labels[item.kind] }}</strong>
        <p>{{ item.message }}</p>
      </div>
      <UiButton
        variant="quiet"
        label="Закрыть"
        :aria-label="'Закрыть уведомление «' + item.message + '»'"
        @click="dismiss(item.id)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '@/shared/ui/UiButton'
import { useNotification } from '@/shared/services'
import { labels } from './NotificationHost.constants'
import type { NotificationHostProps } from './NotificationHost.types'

withDefaults(defineProps<NotificationHostProps>(), {
  label: 'Уведомления',
})

const { items, dismiss } = useNotification()
</script>

<style scoped lang="scss" src="./NotificationHost.scss"></style>
