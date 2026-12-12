import { z } from 'zod'
import {
  CollectionSchema,
  ProductSchema,
  type Category,
  type Collection,
  type Product,
} from '@/domain'

const LocalCatalogSchema = z.object({
  products: z.array(ProductSchema),
  subcategories: z
    .array(z.object({ slug: z.string().min(1), name: z.string().min(1) }))
    .default([]),
  collections: z.array(CollectionSchema).default([]),
  /** Show only these products, leaving out the store's own (the Oriel demo). */
  only: z.boolean().default(false),
})
export type LocalCatalog = z.infer<typeof LocalCatalogSchema>

/**
 * Extra products: the JSON file LOCAL_CATALOG names (relative to the project), bundled at build time through the
 * `@local-catalog` alias (next.config.ts), so the browser's catalogue (the wishlist) has them too. With LOCAL_CATALOG
 * unset the alias points at an empty catalogue and the store is unchanged.
 */
export function parseLocalCatalog(raw: unknown): LocalCatalog {
  return LocalCatalogSchema.parse(raw ?? { products: [] })
}

type Catalog = { products: Product[]; categories: Category[]; collections: Collection[] }

/**
 * The store's own catalogue first, then the local products; their subcategories go under Clothing. With `only`, the
 * store's own products and collections are left out, and Clothing lists just the subcategories the local products use.
 */
export function withLocalCatalog(
  store: Catalog,
  local: Omit<LocalCatalog, 'only'>,
  opts: { only?: boolean } = {},
): Catalog {
  const used = new Set(local.products.map((product) => product.subcategory))
  const clothing = (subcategories: Category['subcategories']) => {
    const all = [...subcategories, ...local.subcategories]
    return opts.only ? all.filter((sub) => used.has(sub.slug)) : all
  }
  return {
    products: opts.only ? local.products : [...store.products, ...local.products],
    categories: store.categories.map((category) =>
      category.slug === 'clothing'
        ? { ...category, subcategories: clothing(category.subcategories) }
        : category,
    ),
    collections: opts.only ? local.collections : [...store.collections, ...local.collections],
  }
}

/** The local products marked featured, for the home page's rail when only local products are shown. */
export function featuredSlugs(local: Pick<LocalCatalog, 'products'>): string[] {
  return local.products.filter((product) => product.featured).map((product) => product.slug)
}
