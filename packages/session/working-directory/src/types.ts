/**
 * Import-free type declarations of the `workingDirectory` Session projection, for Client programs that read it.
 * @module @x1a0f3n9/dsh-working-directory/types
 */

import type {} from '@x1a0f3n9/dsh-session-projection/types'

declare module '@x1a0f3n9/dsh-session-projection/types' {
  interface SessionProjectionMap {
    /** Recorded directory of the Session for observations, or null when none is recorded. */
    workingDirectory: string | null
  }
}
