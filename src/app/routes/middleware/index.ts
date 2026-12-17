import type { RouteMiddleware } from '../routes.define'

const globalFiles = import.meta.glob('./middleware.*.global.ts', {
  eager: true,
  import: 'default',
})

const namedFiles = import.meta.glob(['./middleware.*.ts', '!./middleware.*.*.ts'], {
  import: 'default',
})

/**
 * Проверяет, что модуль экспортирует функцию проверки перехода.
 * @param value - Экспорт модуля по умолчанию.
 * @param file - Путь к файлу для сообщения об ошибке.
 */
function readCheck(value: unknown, file: string) {
  if (typeof value !== 'function') {
    throw new TypeError(`Ожидалась функция middleware в ${file}`)
  }

  return value as RouteMiddleware
}

/** Сортирует глобальные проверки по именам файлов. */
export function getGlobalChecks() {
  const files = Object.keys(globalFiles)
  files.sort()

  const checks: RouteMiddleware[] = []

  for (const file of files) {
    const handler = globalFiles[file]
    const check = readCheck(handler, file)
    checks.push(check)
  }

  return checks
}

/**
 * Загружает и проверяет обработчик маршрута по имени.
 * @param name - Имя обработчика из настроек маршрута.
 */
export async function loadNamedCheck(name: string) {
  const file = `./middleware.${name}.ts`
  const load = namedFiles[file]

  if (!load) {
    throw new Error(`Не найден middleware «${name}»`)
  }

  const check = await load()
  return readCheck(check, file)
}
