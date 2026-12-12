'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { trackEvent } from '@/integration/analytics'
import { promoAttrs, promoLinks } from './promo-links'

const SEEN = 'oriel-promo-seen'
/** A try-on shorter than this was a peek, not a try: no pitch after it. */
const MIN_OPEN_MS = 8000
const PLACE = 'tryon_modal'

/**
 * After a visitor closes a real try-on, once per browser: "Put this on your store". Our widget sends no close event,
 * so this watches its panel (`section.panel` in the open shadow root of <mirror-try>) for its `hidden` attribute.
 * If the widget's markup changes, the modal simply never shows.
 */
export function PromoModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem(SEEN)) return
    } catch {
      return
    }
    let observer: MutationObserver | null = null
    let openedAt = 0
    const watch = (panel: HTMLElement) => {
      if (!panel.hidden) openedAt = Date.now()
      observer = new MutationObserver(() => {
        if (!panel.hidden) {
          openedAt = Date.now()
          return
        }
        const long = openedAt > 0 && Date.now() - openedAt >= MIN_OPEN_MS
        openedAt = 0
        if (!long) return
        observer?.disconnect()
        try {
          localStorage.setItem(SEEN, '1')
        } catch {
          // private mode: it may show again next visit
        }
        setOpen(true)
        trackEvent('demo_promo_shown', { place: PLACE })
      })
      observer.observe(panel, { attributes: true, attributeFilter: ['hidden'] })
    }
    // The widget adds <mirror-try> on the first open, so look for it until it is there.
    const timer = setInterval(() => {
      const panel = document
        .querySelector('mirror-try')
        ?.shadowRoot?.querySelector<HTMLElement>('section.panel')
      if (!panel) return
      clearInterval(timer)
      watch(panel)
    }, 1000)
    return () => {
      clearInterval(timer)
      observer?.disconnect()
    }
  }, [])

  const links = promoLinks(PLACE)
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      title="Liked the try-on?"
      description="Put the same live try-on on your own store."
      closeLabel="Close"
    >
      <p className="font-text text-sm text-ink-soft">
        Mirror Try runs on Shopify, WordPress and WooCommerce, or any site with one script tag. It
        works from the product photos you already have: no 3D models, no new shoots.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <a href={links.signUp} {...promoAttrs(PLACE, 'sign_up')}>
            Get started
          </a>
        </Button>
        <Button asChild variant="secondary">
          <a href={links.pricing} {...promoAttrs(PLACE, 'pricing')}>
            See pricing
          </a>
        </Button>
        <Button asChild variant="ghost">
          <a href={links.demo} {...promoAttrs(PLACE, 'book_demo')}>
            Book a demo
          </a>
        </Button>
      </div>
    </Dialog>
  )
}
