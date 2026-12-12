import { describe, expect, it } from 'vitest'
import { products } from '@/data/products'
import { toMirrorTryProduct, toWidgetTrigger } from './to-plugin-product'

describe('toMirrorTryProduct', () => {
  it('gives the plugin the piece, its sizes and a thumbnail it can afford to load', () => {
    const product = products.find((candidate) => candidate.category === 'clothing')!
    const plugin = toMirrorTryProduct(product)

    expect(plugin).toMatchObject({
      id: product.id,
      name: product.name,
      category: product.category,
      subcategory: product.subcategory,
    })
    expect(plugin.sizes).toEqual(
      product.optionGroups.find((group) => group.kind === 'size')?.values.map((v) => v.value),
    )
    expect(plugin.image?.src).toBe(
      `/_next/image?url=${encodeURIComponent(product.media[0]!.src)}&w=96&q=75`,
    )
  })

  it('works with the little a cart line knows', () => {
    const product = products[0]!
    const plugin = toMirrorTryProduct({
      id: product.id,
      name: product.name,
      category: product.category,
      subcategory: product.subcategory,
      media: product.media,
    })
    expect(plugin.sizes).toBeUndefined()
  })
})

describe('toWidgetTrigger', () => {
  it('gives our widget the full-size front photo, absolute, and every variant under its option labels', () => {
    const product = products.find((candidate) => candidate.category === 'clothing')!
    const trigger = toWidgetTrigger(product, 'http://localhost:3001')

    expect(trigger['data-mirrortry-product']).toBe(product.id)
    expect(trigger['data-mirrortry-name']).toBe(product.name)
    expect(trigger['data-mirrortry-image']).toBe(`http://localhost:3001${product.media[0]!.src}`)
    const label = (key: string) => product.optionGroups.find((group) => group.key === key)!.label
    const first = product.variants[0]!
    expect(JSON.parse(trigger['data-mirrortry-variants']!)[0]).toEqual({
      id: first.id,
      options: Object.fromEntries(
        Object.entries(first.options).map(([key, value]) => [label(key), value]),
      ),
      available: first.stock > 0,
    })
  })

  it('sends no variants for the little a cart line knows', () => {
    const product = products[0]!
    const trigger = toWidgetTrigger(
      {
        id: product.id,
        name: product.name,
        category: product.category,
        subcategory: product.subcategory,
        media: product.media,
      },
      'http://localhost:3001',
    )
    expect(trigger['data-mirrortry-variants']).toBeUndefined()
  })
})
