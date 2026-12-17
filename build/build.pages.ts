import { dirname } from 'node:path'
import { copyFileSync, mkdirSync } from 'node:fs'
import { links, products, categories } from '../src/entities/shop/index.ts'

const paths = ['/404', '/catalog/all', '/catalog/compare', '/catalog/favorites']

for (const link of links) paths.push(link.url)

for (const category of categories) paths.push('/catalog/' + category.icon)

for (const product of products) paths.push('/product/' + product.id)

for (const path of paths) {
  const file = 'dist' + path + '.html'
  const directory = dirname(file)
  mkdirSync(directory, { recursive: true })
  copyFileSync('dist/index.html', file)
}
