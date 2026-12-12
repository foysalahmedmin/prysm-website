import Script from 'next/script'

/**
 * Rybbit (self-hosted, cookieless) at analysis.nextcombinator.com: its own site, "oriel.mirrortry.com", apart from
 * mirrortry.com's marketing traffic. Production builds only. Session replay never records the try-on itself: the
 * widget's <mirror-try> element (camera, the shopper's account) is blocked.
 */
const RYBBIT_SRC = 'https://analysis.nextcombinator.com/api/script.js?siteId=1a59acee98ef'

export function Analytics() {
  if (process.env.NODE_ENV !== 'production') return null
  return (
    <Script src={RYBBIT_SRC} strategy="afterInteractive" data-replay-block-selector="mirror-try" />
  )
}

type Rybbit = { event(name: string, properties?: Record<string, string | number | boolean>): void }

/** A custom Rybbit event from code; nothing until the script has loaded. */
export function trackEvent(name: string, properties?: Record<string, string | number | boolean>) {
  ;(window as unknown as { rybbit?: Rybbit }).rybbit?.event(name, properties)
}
