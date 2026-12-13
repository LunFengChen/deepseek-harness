/** The optional Developer Tools bundle enables both inspectors, including fetch capture. */

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseEntryYaml } from '@deepseek-ai/cordis-plugin-include'

describe('Inspector profile bundle', () => {
  it('publishes one layer containing both inspectors and the Statistics view', () => {
    const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
      publishConfig: { access: string }
      dsh: { bundle: { patch: string } }
      dependencies: Record<string, string>
    }
    expect(manifest.publishConfig.access).toBe('public')
    expect(manifest.dsh.bundle.patch).toBe('./cordis.patch.yml')
    expect(manifest.dependencies).toEqual({
      '@x1a0f3n9/dsh-experimental-client-ui-stats': 'workspace:*',
      '@x1a0f3n9/dsh-experimental-inspector': 'workspace:*',
      '@x1a0f3n9/dsh-client-ui-slot-inspector': 'workspace:*',
      '@x1a0f3n9/dsh-experimental-session-inspector': 'workspace:*',
    })
    expect(parseEntryYaml(readFileSync(new URL(`../${manifest.dsh.bundle.patch}`, import.meta.url), 'utf8'))).toEqual([{ insert: [
      {
        id: 'experimental-inspector', name: '@x1a0f3n9/dsh-experimental-inspector',
        disabled: false, config: { captureFetch: true },
      },
      { id: 'session-inspector', name: '@x1a0f3n9/dsh-experimental-session-inspector' },
      { id: 'client-ui-stats', name: '@x1a0f3n9/dsh-experimental-client-ui-stats' },
      { id: 'slot-inspector', name: '@x1a0f3n9/dsh-client-ui-slot-inspector' },
    ] }])
  })
})
