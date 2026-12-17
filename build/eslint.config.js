import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import { readability } from './readability.js'
import { portfolio } from 'portfolio-vue-tools/lint'
import perfectionist from 'eslint-plugin-perfectionist'
import { withVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'

export default withVueTs(
  js.configs.recommended,
  vue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    plugins: { perfectionist, portfolio },
    rules: {
      ...readability,
      'portfolio/file-names': 'error',
      'portfolio/function-docs': 'error',
      'no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0 }],
      'vue/block-order': ['error', { order: ['template', 'script', 'style'] }],
      'vue/padding-line-between-blocks': ['error', 'always'],
      'perfectionist/sort-imports': [
        'error',
        { type: 'line-length', order: 'asc', groups: [], sortSideEffects: true },
      ],
    },
  },
  {
    files: ['src/**/*.vue', 'app/**/*.vue'],
    ignores: ['src/shared/ui/Ui[A-Z]*/Ui[A-Z]*.vue'],
    rules: {
      'vue/no-restricted-syntax': [
        'error',
        {
          selector:
            'VElement[name=/^(a|button|input|textarea|select|option|optgroup|label|fieldset|legend|output|progress|meter|details|summary|routerlink|nuxtlink|router-link|nuxt-link)$/]',
          message:
            'Используйте компонент UI-системы проекта. Если его нет, добавьте его в систему.',
        },
        {
          selector:
            'VElement[name=/^(div|span)$/] > VStartTag > VAttribute[key.name="role"][value.value=/^(button|link|checkbox|radio|switch|textbox)$/]',
          message: 'Выберите семантический UI-компонент с поддержкой клавиатуры.',
        },
        {
          selector:
            'VElement[name="component"] > VStartTag > VAttribute[key.name="is"][value.value=/^(button|a|input|textarea|select|summary|details|RouterLink|NuxtLink)$/]',
          message: 'Для динамического элемента передайте компонент UI-системы проекта.',
        },
      ],
    },
  },
)
