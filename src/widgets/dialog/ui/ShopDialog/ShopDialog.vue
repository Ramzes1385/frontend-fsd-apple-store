<template>
  <dialog
    ref="dialog"
    class="modal"
    aria-labelledby="modal-heading"
    :class="{ modal_wide: shop.dialog === 'cart' && shop.count }"
    @cancel.prevent="close"
    @click.self="outside"
  >
    <div class="modal__inner stack">
      <UiButton variant="plain" class="square modal__close" :aria-label="closeLabel" @click="close">
        <UiIcon name="close" />
      </UiButton>
      <h2 id="modal-heading" tabindex="-1">{{ heading }}</h2>
      <div v-if="shop.dialog === 'city'" class="stack">
        <UiButton
          variant="plain"
          v-for="city in cities"
          :key="city"
          class="chip"
          :aria-pressed="shop.city === city"
          @click="choose(city)"
        >
          {{ city }}
        </UiButton>
      </div>
      <template
        v-else-if="shop.dialog === 'done' || shop.dialog === 'order' || shop.dialog === 'subscribe'"
      >
        <p>{{ message }}</p>
        <UiButton variant="plain" class="action" @click="close">Продолжить покупки</UiButton>
      </template>
      <template v-else-if="shop.dialog === 'cart' && !shop.count"
        ><img class="modal__empty" :src="imageBase + 'empty.png'" width="160" alt="" />
        <p>Но вы можете легко это исправить</p>
        <UiLink variant="plain" class="action" to="/catalog/all" @click="close"
          >В каталог</UiLink
        ></template
      >
      <template v-else>
        <div v-if="showProduct" class="row modal__product">
          <img :src="imageBase + shop.current.image" width="84" alt="" />
          <div>
            <h3>{{ shop.current.name }}</h3>
            <p>{{ money(shop.current.price) }}</p>
          </div>
        </div>
        <template v-if="shop.dialog === 'added'"
          ><UiButton variant="plain" class="action" @click="shop.open('cart')"
            >Оформить заказ</UiButton
          ><UiButton variant="plain" class="blue" @click="close"
            >Продолжить покупки</UiButton
          ></template
        >
        <form v-else class="modal__form" novalidate @submit.prevent="submit">
          <div v-if="shop.dialog === 'cart'" class="stack modal__lines">
            <div v-for="line in shop.lines" :key="line.product.id" class="row modal__line">
              <img width="58" :src="imageBase + line.product.image" alt="" />
              <div class="stack">
                <span>{{ line.product.name }}</span>
                <div class="space">
                  <b>{{ money(line.product.price * line.quantity) }}</b>
                  <div class="row">
                    <UiButton
                      variant="plain"
                      type="button"
                      class="square"
                      aria-label="Уменьшить количество"
                      @click="shop.change(line.product, -1)"
                    >
                      −</UiButton
                    >{{ line.quantity
                    }}<UiButton
                      variant="plain"
                      type="button"
                      class="square"
                      aria-label="Увеличить количество"
                      :disabled="line.quantity >= 99"
                      @click="shop.change(line.product, 1)"
                    >
                      +
                    </UiButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="stack">
            <template v-if="shop.dialog === 'cart'">
              <p class="space">Доставка <b>0 ₽</b></p>
              <h3 class="space">
                Итого <b>{{ money(shop.total) }}</b>
              </h3>
              <UiSelect
                label="Выберите способ оплаты"
                v-model="form.payment"
                :options="['Картой при получении', 'Наличными']"
              />
              <UiSelect
                label="Способ доставки"
                v-model="form.delivery"
                :options="['Доставка', 'Самовывоз']"
              />
              <UiField
                v-if="form.delivery === 'Доставка'"
                v-model="form.address"
                label="Адрес доставки"
                :error="errors.address"
                show-label
              />
              <p v-else>Москва, ул. Барклая, 8</p>
              <UiField
                v-model="form.email"
                kind="email"
                label="Электронная почта"
                :error="errors.email"
                show-label
              />
            </template>
            <template v-if="shop.dialog === 'credit'">
              <UiSelect
                label="Выберите банк"
                v-model="form.bank"
                :options="['Сбербанк', 'ВТБ', 'Альфа-Банк']"
              />
              <UiSelect label="Срок кредита" v-model="form.months" :options="terms" />
              <p>
                Примерный платёж без процентов <b>{{ payment }} / мес.</b>
              </p>
              <UiSelect
                label="Есть задолженность по кредитам?"
                v-model="form.debt"
                :options="['Нет', 'Да']"
              />
              <UiField v-model="form.age" label="Возраст" :error="errors.age" />
            </template>
            <UiField
              v-if="shop.dialog === 'lower'"
              v-model="form.url"
              kind="url"
              label="Ссылка на товар дешевле"
              :error="errors.url"
            />
            <UiField
              v-if="shop.dialog === 'trade'"
              v-model="form.device"
              label="Модель вашего устройства"
              :error="errors.device"
            />
            <p v-if="shop.dialog === 'callback'">Оставьте номер для связи с менеджером</p>
            <UiField
              v-model="form.phone"
              kind="tel"
              label="Ваш телефон"
              :error="errors.phone"
              show-label
            />
            <UiButton variant="plain" class="action" type="submit">{{ action }}</UiButton>
            <small class="muted">Данные останутся в браузере. Отправка и оплата отключены.</small>
          </div>
        </form>
        <p class="muted">
          Нужна помощь с заказом?
          <UiLink variant="plain" href="tel:+78125619662" class="blue">+7 812 561 96 62</UiLink>
        </p>
      </template>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { money } from '@/entities/shop'
import { imageBase } from '@/shared/images'
import { useShopDialog } from './ShopDialog.composable'
import type { ShopDialogProps } from './ShopDialog.types'
import { UiButton, UiLink, UiIcon, UiField, UiSelect } from '@/shared/ui'
withDefaults(defineProps<ShopDialogProps>(), { closeLabel: 'Закрыть окно' })
const {
  shop,
  form,
  errors,
  heading,
  terms,
  payment,
  action,
  showProduct,
  submit,
  choose,
  cities,
  message,
  close,
  outside,
} = useShopDialog()
</script>

<style scoped lang="scss" src="./ShopDialog.scss"></style>
