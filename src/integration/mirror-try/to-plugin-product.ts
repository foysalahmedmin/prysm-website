import type { Product } from '@/domain'
import type { MirrorTryProduct } from '@/plugins/mirror-try'

export type TryOnSource = Pick<Product, 'id' | 'name' | 'category' | 'subcategory' | 'media'> &
  Partial<Pick<Product, 'optionGroups' | 'variants'>>

/** Asks the store's image optimiser for a thumbnail, so the plugin never loads a full photo. */
function thumbnail(src: string): string {
  return src.startsWith('/') ? `/_next/image?url=${encodeURIComponent(src)}&w=96&q=75` : src
}

/** The only place that knows both the store's product shape and the plugin's. */
export function toMirrorTryProduct(product: TryOnSource): MirrorTryProduct {
  const image = product.media[0]
  const sizes = product.optionGroups
    ?.find((group) => group.kind === 'size')
    ?.values.map(({ value }) => value)

  return {
    id: product.id,
    name: product.name,
    category: product.category,
    subcategory: product.subcategory,
    image: image ? { src: thumbnail(image.src), alt: image.alt } : undefined,
    sizes: sizes && sizes.length > 0 ? sizes : undefined,
  }
}

/** The `data-mirrortry-*` attributes our real widget reads from a trigger it draws a "Try on" button into. */
export type WidgetTrigger = {
  'data-mirrortry-trigger': ''
  'data-mirrortry-product': string
  'data-mirrortry-image': string
  'data-mirrortry-name': string
  'data-mirrortry-variants'?: string
}

/**
 * For our real widget: the full-size front photo as an absolute URL (the platform fetches it), and each variant with
 * its options under the labels shoppers see, so the mirror's chips and Add to cart use the store's own variant ids.
 */
export function toWidgetTrigger(product: TryOnSource, siteUrl: string): WidgetTrigger {
  const label = (key: string) =>
    product.optionGroups?.find((group) => group.key === key)?.label ?? key
  const variants = product.variants?.map((variant) => ({
    id: variant.id,
    options: Object.fromEntries(
      Object.entries(variant.options).map(([key, value]) => [label(key), value]),
    ),
    available: variant.stock > 0,
  }))
  const image = product.media[0]
  return {
    'data-mirrortry-trigger': '',
    'data-mirrortry-product': product.id,
    'data-mirrortry-image': image ? new URL(image.src, siteUrl).href : '',
    'data-mirrortry-name': product.name,
    ...(variants?.length ? { 'data-mirrortry-variants': JSON.stringify(variants) } : {}),
  }
}
