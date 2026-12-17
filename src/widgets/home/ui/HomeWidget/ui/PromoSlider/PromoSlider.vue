<template>
  <section
    class="promo"
    :class="{ promo_dark: second }"
    aria-label="Предложения"
    @touchstart.passive="start"
    @touchend.passive="finish"
  >
    <div class="wrap promo__inner">
      <UiButton variant="plain" class="square" aria-label="Предыдущее предложение" @click="toggle">
        <UiIcon name="previous" />
      </UiButton>
      <div :key="slide.id" class="promo__stage motion-reveal" aria-live="polite">
        <img
          class="promo__image"
          :src="second ? imageBase + 'pro.jpg' : imageBase + 'hero.png'"
          :alt="slide.name"
          width="398"
          height="479"
          fetchpriority="high"
        />
        <div class="promo__copy">
          <div v-if="!second" class="promo__name" aria-label="iPhone 14">iPh<i></i>ne 14</div>
          <div v-else class="promo__second">iPhone 14 Pro Max</div>
          <p class="promo__price">
            от <span>{{ money(slide.price) }}</span>
          </p>
          <UiLink variant="plain" class="action" :to="'/product/' + slide.id">подробнее</UiLink>
        </div>
      </div>
      <UiButton variant="plain" class="square" aria-label="Следующее предложение" @click="toggle">
        <UiIcon name="next" />
      </UiButton>
    </div>
  </section>
</template>

<script setup lang="ts">
import { money } from '@/entities/shop'
import { imageBase } from '@/shared/images'
import { UiIcon, UiButton, UiLink } from '@/shared/ui'
import { usePromoSlider } from './PromoSlider.composable'
import type { PromoSliderProps } from './PromoSlider.types'
const props = defineProps<PromoSliderProps>()
const { slide, second, toggle, start, finish } = usePromoSlider(props)
</script>

<style scoped lang="scss" src="./PromoSlider.scss"></style>
