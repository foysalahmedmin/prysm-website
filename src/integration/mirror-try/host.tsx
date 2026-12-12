'use client'

import { useEffect } from 'react'
import { brand } from '@/config/brand'
import { env } from '@/config/env'
import { trackEvent } from '@/integration/analytics'
import { MirrorTry, type MirrorTryConfig } from '@/plugins/mirror-try'
import { PromoModal } from './promo-modal'
import { useCartStore } from '@/stores/cart-store'
import { useToastStore } from '@/stores/toast-store'

const config: MirrorTryConfig = {
  storeId: brand.id,
  storeName: brand.name,
  assetBase: '/mirror-try',
  theme: 'system',
  launcher: { corner: 'bottom-left' },
}

/**
 * Mounts Mirror Try once, in the root layout. With NEXT_PUBLIC_MIRRORTRY_KEY set it loads our real widget
 * (embed.js from the platform); otherwise the built-in plugin draws its own UI in a shadow root and the store only
 * chooses where the floating card starts (placement.css).
 */
export function MirrorTryHost() {
  return env.mirrorTry ? (
    <>
      <RealMirrorTry publicKey={env.mirrorTry.key} platformUrl={env.mirrorTry.platformUrl} />
      <PromoModal />
    </>
  ) : (
    <MirrorTry config={config} />
  )
}

type AddDetail = { product?: unknown; variantId?: unknown }

function RealMirrorTry({ publicKey, platformUrl }: { publicKey: string; platformUrl: string }) {
  useEffect(() => {
    if (!document.querySelector('script[data-mirrortry]')) {
      const base = platformUrl.replace(/\/+$/, '')
      const script = document.createElement('script')
      script.src = `${base}/embed.js`
      script.async = true
      script.dataset.key = publicKey
      script.dataset.api = base
      script.dataset.mirrortry = ''
      document.head.appendChild(script)
    }
    // The mirror's Add to cart: we take it (preventDefault) and answer, so it lands in this store's own bag.
    const onAdd = (event: Event) => {
      const detail = (event as CustomEvent<AddDetail>).detail
      if (typeof detail?.product !== 'string' || typeof detail.variantId !== 'string') return
      event.preventDefault()
      const { product, variantId } = detail
      useCartStore.getState().add({ productId: product, variantId })
      useToastStore.getState().showToast({ message: 'Added to Bag', type: 'success' })
      trackEvent('tryon_add_to_cart', { product })
      document.dispatchEvent(
        new CustomEvent('mirrortry:add-to-cart-done', { detail: { product, variantId, ok: true } }),
      )
    }
    document.addEventListener('mirrortry:add-to-cart', onAdd)
    return () => document.removeEventListener('mirrortry:add-to-cart', onAdd)
  }, [publicKey, platformUrl])
  return null
}
