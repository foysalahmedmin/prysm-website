import { describe, expect, it } from 'vitest'
import { products } from '@/data/products'
import { featuredSlugs, parseLocalCatalog, withLocalCatalog } from './local-catalog'

const extra = { ...products[0]!, id: 'local-001', slug: 'local-panjabi', subcategory: 'panjabi' }

describe('parseLocalCatalog', () => {
  it('is empty, and not only, when nothing is configured', () => {
    expect(parseLocalCatalog(undefined)).toEqual({
      products: [],
      subcategories: [],
      collections: [],
      only: false,
    })
    expect(parseLocalCatalog({ products: [] }).only).toBe(false)
  })

  it('carries only from the file', () => {
    expect(parseLocalCatalog({ products: [extra], only: true }).only).toBe(true)
  })

  it('reads products, extra clothing subcategories and collections', () => {
    const local = parseLocalCatalog({
      products: [extra],
      subcategories: [{ slug: 'panjabi', name: 'Panjabi' }],
      collections: [
        { slug: 'south-asian', name: 'South Asian', description: 'Panjabi, kurta, saree.' },
      ],
    })
    expect(local.products.map((p) => p.id)).toEqual(['local-001'])
    expect(local.subcategories).toEqual([{ slug: 'panjabi', name: 'Panjabi' }])
    expect(local.collections[0]!.slug).toBe('south-asian')
  })

  it('refuses a product the store could not show', () => {
    expect(() => parseLocalCatalog({ products: [{ ...extra, price: 0 }] })).toThrow()
  })
})

describe('withLocalCatalog', () => {
  it('adds local products after the store’s own and their subcategories under Clothing', () => {
    const merged = withLocalCatalog(
      {
        products,
        categories: [{ slug: 'clothing', name: 'Clothing', description: 'x', subcategories: [] }],
        collections: [],
      },
      { products: [extra], subcategories: [{ slug: 'panjabi', name: 'Panjabi' }], collections: [] },
    )
    expect(merged.products.at(-1)!.id).toBe('local-001')
    expect(merged.products.length).toBe(products.length + 1)
    expect(merged.categories[0]!.subcategories).toEqual([{ slug: 'panjabi', name: 'Panjabi' }])
  })
})

describe('withLocalCatalog, local only', () => {
  it('shows only the local products, their collections and the subcategories they use', () => {
    const merged = withLocalCatalog(
      {
        products,
        categories: [
          {
            slug: 'clothing',
            name: 'Clothing',
            description: 'x',
            subcategories: [
              { slug: 'tops', name: 'Tops' },
              { slug: 'skirts', name: 'Skirts' },
            ],
          },
        ],
        collections: [{ slug: 'old', name: 'Old', description: 'x' }],
      },
      {
        products: [extra, { ...extra, id: 'local-002', slug: 'local-tee', subcategory: 'tops' }],
        subcategories: [
          { slug: 'panjabi', name: 'Panjabi' },
          { slug: 'saree', name: 'Saree' },
        ],
        collections: [{ slug: 'south-asian', name: 'South Asian', description: 'x' }],
      },
      { only: true },
    )
    expect(merged.products.map((p) => p.id)).toEqual(['local-001', 'local-002'])
    expect(merged.collections.map((c) => c.slug)).toEqual(['south-asian'])
    expect(merged.categories[0]!.subcategories.map((s) => s.slug)).toEqual(['tops', 'panjabi'])
  })
})

describe('featuredSlugs', () => {
  it('lists the featured local products for the home page rail', () => {
    const local = {
      products: [
        { ...extra, featured: true },
        { ...extra, slug: 'quiet', featured: false },
      ],
      subcategories: [],
      collections: [],
    }
    expect(featuredSlugs(local)).toEqual(['local-panjabi'])
  })
})
