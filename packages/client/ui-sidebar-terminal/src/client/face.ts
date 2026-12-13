/** Injected terminal commands and keyed observable state. */
import type { WebTerminalId } from '@x1a0f3n9/dsh-api-terminal-controller/types'
import type { TerminalView, TerminalViewState } from '@x1a0f3n9/dsh-api-terminal-controller/client'
import type { HostObservable } from '@x1a0f3n9/dsh-client-ui-slots/client'

/** The terminal's React-free model is resolved by sidebar occurrence. */
export interface TerminalInjected {
  /** @param key - sidebar occurrence key. @returns its terminal commands. */
  readonly view: (key: string) => TerminalView
  readonly keyedHooks: { readonly terminal: (key: string) => HostObservable<TerminalViewState> }
}


declare module '@x1a0f3n9/dsh-client-ui-sidebar-right/client' {
  interface SidebarRightTabParamsMap {
    /** An existing Host terminal selected from the Session terminal list. */
    terminal: { terminalId: WebTerminalId } | { shellPath: string }
  }
}
