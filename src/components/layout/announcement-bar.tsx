'use client'

import { useState } from 'react'
import { promoAttrs, promoLinks } from '@/integration/mirror-try/promo-links'

export interface AnnouncementBarProps {
  message?: string
  actionLabel?: string
  actionHref?: string
}

/** The strip above the nav: on Oriel it says this store runs on Mirror Try and links to it. */
export function AnnouncementBar({
  message = 'This demo store runs on Mirror Try: live virtual try-on for fashion stores.',
  actionLabel = 'Add it to your store',
  actionHref = promoLinks('banner').site,
}: AnnouncementBarProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <aside
      aria-label="Announcement"
      className="w-full bg-ink px-4 py-2 text-xs text-on-brand tabular-nums transition-all"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex-1 text-center font-medium">
          <span>{message}</span>{' '}
          <a
            href={actionHref}
            {...promoAttrs('banner', 'site')}
            className="whitespace-nowrap underline underline-offset-2 transition-colors hover:text-on-brand/80"
          >
            {actionLabel} →
          </a>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="-mr-1 rounded p-1 text-on-brand/60 transition-colors hover:text-on-brand focus-visible:outline-2 focus-visible:outline-focus"
        >
          ✕
        </button>
      </div>
    </aside>
  )
}
