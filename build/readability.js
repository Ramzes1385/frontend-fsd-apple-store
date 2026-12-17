const compoundConditions = [
  'IfStatement[alternate][consequent.type!="BlockStatement"]',
  'IfStatement[alternate] > :not(BlockStatement, IfStatement).alternate',
  'IfStatement > IfStatement[consequent.type!="BlockStatement"]',
  'IfStatement > BlockStatement > IfStatement[consequent.type!="BlockStatement"]',
  'IfStatement[consequent.type!="BlockStatement"] + IfStatement',
  'IfStatement + IfStatement[consequent.type!="BlockStatement"]',
  'IfStatement[test.type="LogicalExpression"][consequent.type!="BlockStatement"]',
]

const branchSelector = compoundConditions.join(', ')
const callbacks = ':matches(ArrowFunctionExpression, FunctionExpression)'
const computedValues = ':matches(CallExpression, ArrayExpression, NewExpression)'

const simpleCode = [
  'error',
  {
    selector: 'CallExpression[callee.property.name="glob"][typeArguments]',
    message: 'Разделите загрузку файлов и проверку их типов.',
  },
  {
    selector: `CallExpression[callee.property.name=/^(sort|toSorted)$/] > ${callbacks}`,
    message: 'Используйте именованную функцию сравнения.',
  },
  {
    selector: `NewExpression[callee.name=/^(Set|Map)$/] > ${computedValues}`,
    message: 'Подготовьте данные в переменной перед созданием коллекции.',
  },
  {
    selector: 'CallExpression > ArrayExpression > SpreadElement',
    message: 'Соберите массив в отдельной переменной до вызова.',
  },
  {
    selector: 'NewExpression[callee.name!=/^(Set|Map)$/] > ArrayExpression > SpreadElement',
    message: 'Соберите массив в отдельной переменной до вызова.',
  },
  {
    selector: `CallExpression[callee.property.name="beforeEach"] > ${callbacks}`,
    message: 'Передайте именованную функцию проверки маршрута.',
  },
  {
    selector: branchSelector,
    message: 'Оформите каждую ветку отдельным блоком с фигурными скобками.',
  },
  {
    selector: 'TSTypeOperator[operator="keyof"][typeAnnotation.type="TSTypeQuery"]',
    message: 'Используйте простой именованный тип или обращайтесь к объекту по ключу.',
  },
  {
    selector: 'TSIndexedAccessType[objectType.type=/^(TSIndexedAccessType|TSTypeQuery)$/]',
    message: 'Объявите тип элемента отдельно.',
  },
  {
    selector: 'TSSatisfiesExpression[expression.type="TSAsExpression"]',
    message: 'Задайте тип переменной при объявлении.',
  },
  {
    selector: 'MemberExpression[object.type="CallExpression"][property.name=/^(use|mount)$/]',
    message: 'Создайте приложение и подключайте каждый плагин отдельной командой.',
  },
]

const separateConditions = { blankLine: 'always', prev: 'if', next: 'if' }

export const readability = {
  curly: ['error', 'multi-line', 'consistent'],
  'no-restricted-syntax': simpleCode,
  'padding-line-between-statements': ['error', separateConditions],
}
