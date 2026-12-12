import type { HomeContent } from '@/domain'

export const home: HomeContent = {
  hero: {
    eyecatch: 'Try before you buy',
    headline: 'See it on you, live.',
    body: 'Press Try on beside any piece and your camera shows you wearing it, in real time.',
    cta: { label: 'Shop all pieces', href: '/shop' },
    media: {
      src: '/images/home/hero-oriel.jpg',
      alt: 'A red maxi dress, a navy wool blazer and a black linen midi dress, each worn by a model',
      width: 1920,
      height: 1080,
    },
  },
  featuredRail: {
    title: 'Signature pieces',
    subtitle: 'Shirts, tees and knits, ready to try on.',
    productSlugs: [
      'spectral-trench-coat',
      'refractive-double-breasted-blazer',
      'spectral-silk-button-down',
      'holographic-mesh-tee',
    ],
  },
  categories: [
    {
      slug: 'tops',
      title: 'Tops',
      subtitle: 'Shirts, tees, polos and knits',
      media: {
        src: 'https://cdn.shopify.com/s/files/1/1027/5595/9147/files/ourdata-buffalo-check-shirt-model.jpg?v=1795679347',
        alt: 'A blue plaid shirt worn open over a grey tee',
        width: 1050,
        height: 1400,
      },
    },
    {
      slug: 'dresses',
      title: 'Dresses',
      subtitle: 'Maxis, midis and minis',
      media: {
        src: 'https://cdn.shopify.com/s/files/1/1027/5595/9147/files/ourdata-red-corset-maxi-dress-model.jpg?v=1795679566',
        alt: 'A red corset maxi dress',
        width: 1050,
        height: 1400,
      },
    },
    {
      slug: 'ethnic',
      title: 'Ethnic',
      subtitle: 'Kurtas, panjabis, sarees and three-pieces',
      media: {
        src: 'https://cdn.shopify.com/s/files/1/1027/5595/9147/files/ourdata-embroidered-three-piece-model.jpg?v=1795679787',
        alt: 'An embroidered three-piece in deep brown',
        width: 1050,
        height: 1400,
      },
    },
  ],
  editorial: {
    title: 'The Physics of Liquid Silk',
    body: 'Spun from high-twist mulberry fibres infused with micronised silica, our signature liquid silk moves like running water and refracts ambient sunlight with every gesture.',
    quote: 'Structure without rigidity, radiance without ostentation.',
    media: {
      src: '/images/home/editorial.webp',
      alt: 'Close view of the neck and shoulders of a sand-coloured silk duster',
      width: 1200,
      height: 800,
    },
    cta: { label: 'Read the story', href: '/journal/the-physics-of-liquid-silk' },
  },
  mirrorTryExplainer: {
    title: 'Virtual Fitting in Real Light',
    subtitle:
      'Try a piece on with your camera before you order. Mirror Try measures you and shows the fit live.',
    steps: [
      {
        step: 1,
        title: 'Choose Try on',
        description: 'Every top, knit, coat and trouser has a Try on button.',
      },
      {
        step: 2,
        title: 'Turn on your camera',
        description:
          'Mirror Try reads your size in a few seconds, or you type your measurements in.',
      },
      {
        step: 3,
        title: 'See it on you',
        description: 'Move and turn in the light, then save the trial to check it later.',
      },
    ],
    cta: { label: 'Open Mirror Try' },
  },
  journalTeasers: {
    title: 'From the Studio',
    postSlugs: ['the-physics-of-liquid-silk', 'light-absorption-in-modern-textiles'],
  },
  newsletter: {
    title: 'Stay in the loop',
    description: 'New pieces as they land, once a month.',
    placeholder: 'Email address',
    cta: 'Subscribe',
  },
}
