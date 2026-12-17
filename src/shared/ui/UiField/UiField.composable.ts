import { computed } from 'vue'
import type { Ref } from 'vue'
import type { UiFieldProps } from './UiField.types'

/**
 * Форматирует номер с российским кодом страны.
 * @param value - Введённые или вставленные символы.
 */
function maskPhone(value: string) {
  const digits = value.replace(/\D/g, '')
  const local = digits.replace(/^[78]/, '')
  const number = local.slice(0, 10)
  if (!number) {
    return ''
  }
  let result = '+7 (' + number.slice(0, 3)
  if (number.length > 3) {
    result += ') ' + number.slice(3, 6)
  }

  if (number.length > 6) {
    result += '-' + number.slice(6, 8)
  }

  if (number.length > 8) {
    result += '-' + number.slice(8)
  }
  return result
}

/**
 * Связывает поле с маской по формату ввода.
 * @param props - Формат и подпись поля.
 * @param model - Редактируемое значение.
 */
export function useUiField(props: UiFieldProps, model: Ref<string>) {
  return computed({
    /** Возвращает текущее значение поля. */
    get() {
      return model.value
    },

    /**
     * Очищает ввод перед передачей форме.
     * @param value - Новое значение.
     */
    set(value: string) {
      if (props.kind === 'tel') {
        model.value = maskPhone(value)
      } else if (props.kind === 'email' || props.kind === 'url') {
        model.value = value.replace(/\s/g, '')
      } else {
        model.value = value
      }
    },
  })
}
