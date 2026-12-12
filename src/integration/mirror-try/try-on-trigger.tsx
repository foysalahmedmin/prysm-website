'use client'

import { env } from '@/config/env'
import { MirrorTryTrigger } from '@/plugins/mirror-try'
import { toMirrorTryProduct, toWidgetTrigger, type TryOnSource } from './to-plugin-product'

interface TryOnTriggerProps {
  product: TryOnSource
  /** `sm` for cards and lists, `md` beside the product page's main button. */
  size?: 'sm' | 'md'
}

/** What store pages render. They pass a store product; the plugin gets its own shape. */
export function TryOnTrigger({ product, size }: TryOnTriggerProps) {
  if (env.mirrorTry) {
    // Our real widget draws its "Try on" button into this spot; the height is held so nothing jumps.
    return (
      <span
        {...toWidgetTrigger(product, env.siteUrl)}
        data-mirrortry-size={size ?? 'sm'}
        data-rybbit-event="tryon_opened"
        data-rybbit-prop-product={product.name}
        data-rybbit-prop-from={size === 'md' ? 'product_page' : 'product_card'}
        style={{
          display: 'inline-flex',
          verticalAlign: 'middle',
          minHeight: size === 'md' ? 56 : 34,
        }}
      />
    )
  }
  return <MirrorTryTrigger product={toMirrorTryProduct(product)} size={size} />
}
