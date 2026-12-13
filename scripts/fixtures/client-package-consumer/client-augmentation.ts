/**
 * Type compatibility commitment to external TypeScript consumers, two-file scenario: this file augments the `/client`
 * subpath. [`two-file-assertions.ts`](two-file-assertions.ts) reads the result.
 */
import type {} from '@x1a0f3n9/dsh-client-ui-slots/client'

declare module '@x1a0f3n9/dsh-client-ui-slots/client' {
  interface SlotMap {
    'consumer.client': { kind: 'single'; scope: 'root'; owner: { readonly count: number } }
  }
  interface GlobalStandardProps {
    clientSeat: () => number
  }
}
