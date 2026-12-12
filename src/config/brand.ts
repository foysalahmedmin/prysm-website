import type { CurrencyCode } from '@/domain/money'

// The only brand-specific TypeScript file in the shared baseline.
export const brand = {
  id: 'prysm',
  name: 'ORIEL',
  tagline: 'See it on you, live.',
  description: 'Everyday clothing and ethnic wear you can try on live with your camera.',
  locale: 'en-US',
  currency: 'USD' as CurrencyCode,
  taxRate: 0.08,
  contactEmail: 'hello@mirrortry.com',
  cartNoun: 'Bag',
} as const

export type Brand = typeof brand
