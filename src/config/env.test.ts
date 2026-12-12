import { describe, expect, it } from 'vitest'
import { parseEnv } from './env'

describe('parseEnv', () => {
  it('falls back to demo-friendly defaults', () => {
    expect(parseEnv({})).toEqual({
      siteUrl: 'http://localhost:3001',
      dataSource: 'static',
      demoMode: true,
      mirrorTry: null,
    })
  })

  it('reads explicit values', () => {
    const env = parseEnv({
      NEXT_PUBLIC_SITE_URL: 'https://prysm.example.com',
      NEXT_PUBLIC_DATA_SOURCE: 'api',
      NEXT_PUBLIC_DEMO_MODE: 'false',
    })
    expect(env).toEqual({
      siteUrl: 'https://prysm.example.com',
      dataSource: 'api',
      demoMode: false,
      mirrorTry: null,
    })
  })

  it('switches to the real Mirror Try widget when a store key is set', () => {
    expect(parseEnv({ NEXT_PUBLIC_MIRRORTRY_KEY: 'mt_pub_demo' }).mirrorTry).toEqual({
      key: 'mt_pub_demo',
      platformUrl: 'https://app.mirrortry.com',
    })
    expect(
      parseEnv({
        NEXT_PUBLIC_MIRRORTRY_KEY: 'mt_pub_demo',
        NEXT_PUBLIC_MIRRORTRY_URL: 'http://localhost:3100',
      }).mirrorTry,
    ).toEqual({ key: 'mt_pub_demo', platformUrl: 'http://localhost:3100' })
  })

  it('rejects an unknown data source', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_DATA_SOURCE: 'sqlite' })).toThrow()
  })
})
