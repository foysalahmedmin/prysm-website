/** Where Oriel sends visitors who want Mirror Try on their own store; utm_* lets mirrortry.com's analytics see them. */
const utm = (place: string) => `utm_source=oriel&utm_medium=demo&utm_campaign=${place}`

export const promoLinks = (place: string) => ({
  site: `https://mirrortry.com/?${utm(place)}`,
  signUp: `https://app.mirrortry.com/sign-up?${utm(place)}`,
  pricing: `https://mirrortry.com/pricing?${utm(place)}`,
  demo: `https://mirrortry.com/demo?${utm(place)}`,
})

/** Rybbit attributes for a link to Mirror Try: one event, `demo_cta_click`, with where it sat and where it goes. */
export const promoAttrs = (place: string, target: string) => ({
  'data-rybbit-event': 'demo_cta_click',
  'data-rybbit-prop-place': place,
  'data-rybbit-prop-target': target,
})
