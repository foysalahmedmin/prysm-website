'use client'

import type { ComponentProps } from 'react'
import { env } from '@/config/env'
import { openMirrorTry } from '@/plugins/mirror-try'

/**
 * A store-styled button that opens Mirror Try without a product, for copy that talks about the
 * fitting itself. Works with `<Button asChild>`.
 */
export function OpenMirrorTry({ onClick, type = 'button', ...props }: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      data-rybbit-event="tryon_opened"
      data-rybbit-prop-from="open_button"
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (env.mirrorTry) (window as { MirrorTry?: { open(): void } }).MirrorTry?.open()
        else openMirrorTry()
      }}
    />
  )
}
