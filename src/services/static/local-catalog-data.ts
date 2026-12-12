import raw from '@local-catalog'
import { parseLocalCatalog } from './local-catalog'

/** The catalogue LOCAL_CATALOG names, or an empty one (see next.config.ts and vitest.config.mts). */
export const localCatalog = parseLocalCatalog(raw)
