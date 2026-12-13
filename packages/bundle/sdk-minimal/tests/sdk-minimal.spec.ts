/** The standalone SDK-minimal bundle's complete declared Cordis tree. */

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { parseEntryYaml } from '@deepseek-ai/cordis-plugin-include'

function packageName(specifier: string): string {
  return specifier.startsWith('@') ? specifier.split('/').slice(0, 2).join('/') : specifier.split('/')[0]!
}

describe('dsh-sdk-minimal bundle', () => {
  it('declares one standalone allowlisted tree with every row dependency', () => {
    const root = fileURLToPath(new URL('..', import.meta.url))
    const manifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>
      dsh?: { bundle?: { patch?: string } }
    }
    expect(manifest.dsh?.bundle?.patch).toBe('./cordis.patch.yml')
    const patches = parseEntryYaml(readFileSync(resolve(root, manifest.dsh!.bundle!.patch!), 'utf8')) as Array<{ insert?: Array<{ id?: string; inject?: string[]; name?: string; config?: Record<string, unknown>; disabled?: unknown }> }>
    expect(patches).toHaveLength(1)
    const rows = patches[0]?.insert ?? []
    expect(rows.map(row => [row.id, row.name])).toEqual([
      ['sdk-app-startup', '@x1a0f3n9/dsh-sdk-app'],
      ['sdk-jsonrpc-server', '@x1a0f3n9/dsh-sdk-jsonrpc-server'],
      ['deepseek-llm-api-extensions', '@x1a0f3n9/dsh-deepseek-llm-api-extensions'],
      ['session-log-deepseek', '@x1a0f3n9/dsh-session-log-deepseek'],
      ['plugin-package-inventory-deepseek', '@x1a0f3n9/dsh-plugin-package-inventory-deepseek'],
      ['deepseek-auth', '@x1a0f3n9/dsh-deepseek-auth'],
      ['llm-deepseek', '@x1a0f3n9/dsh-llm-deepseek-api-key'],
      ['sandbox', '@x1a0f3n9/dsh-sandbox-local'],
      ['filesystem', '@x1a0f3n9/dsh-fs-local'],
      ['attachment-local', '@x1a0f3n9/dsh-attachment-local'],
      ['tool-fs', '@x1a0f3n9/dsh-tool-fs'],
      ['working-directory', '@x1a0f3n9/dsh-working-directory'],
      ['working-directory-context', '@x1a0f3n9/dsh-working-directory-context'],
      ['session-projection', '@x1a0f3n9/dsh-session-projection'],
      ['token-meter', '@x1a0f3n9/dsh-token-meter'],
      ['compaction-basic', '@x1a0f3n9/dsh-compaction-basic'],
      ['image-offload', '@x1a0f3n9/dsh-compaction-image-offload'],
      ['sandbox-policy', '@x1a0f3n9/dsh-sandbox-policy'],
      ['subprocess', '@x1a0f3n9/dsh-subprocess-local'],
      ['pty', '@x1a0f3n9/dsh-terminal'],
      ['terminal-bash', '@x1a0f3n9/dsh-terminal-bash'],
      ['terminal-pwsh', '@x1a0f3n9/dsh-terminal-bash'],
      ['timer', '@deepseek-ai/cordis-plugin-timer'],
      ['llm', '@x1a0f3n9/dsh-llm'],
      ['session', '@x1a0f3n9/dsh-session-store'],
      ['session-title', '@x1a0f3n9/dsh-session-title'],
      ['system-prompt', '@x1a0f3n9/dsh-system-prompt'],
      ['tools', '@x1a0f3n9/dsh-tools'],
      ['tool-registry-native', '@x1a0f3n9/dsh-tool-registry-native'],
      ['mcp-resources', '@x1a0f3n9/dsh-mcp-resources'],
      ['agent', '@x1a0f3n9/dsh-agent'],
      ['llm-retry', '@x1a0f3n9/dsh-llm-retry'],
      ['jobs', '@x1a0f3n9/dsh-jobs-local'],
      ['agent-loop', '@x1a0f3n9/dsh-agent-loop'],
      ['persistent-bash', '@x1a0f3n9/dsh-tool-bash-persistent'],
      ['persistent-pwsh', '@x1a0f3n9/dsh-tool-pwsh-persistent'],
      ['sessions', '@x1a0f3n9/dsh-session-persistence-jsonl'],
      ['session-data-persisted', '@x1a0f3n9/dsh-session-data-persisted'],
      ['session-checkpoint-policy', '@x1a0f3n9/dsh-session-checkpoint-policy'],
    ])
    expect(rows.find(row => row.id === 'sdk-app-startup')?.config).toEqual({ profile: 'sdk-minimal' })
    expect(rows.find(row => row.id === 'sdk-jsonrpc-server')).toMatchObject({
      inject: ['sdkAppStartup', 'loader'],
      config: { maxTokensAsSuccess: false },
    })
    expect(rows.find(row => row.id === 'llm-deepseek')?.config).toEqual({
      apiKeyEnv: 'DEEPSEEK_API_KEY',
      defaultContextWindow: { __jsExpr: 'Number(process.env.DSH_CONTEXT_WINDOW ?? 1000000)' },
      streamIdleTimeoutMs: 172800000,
    })
    expect(rows.find(row => row.id === 'system-prompt')?.config).toEqual({
      includeHarnessIdentity: false,
      includeRuntimeContext: false,
      personaPrefix: { __jsExpr: "process.env.DSH_SYSTEM_PROMPT ?? 'You are a helpful software engineer assistant.'" },
    })
    expect(rows.find(row => row.id === 'agent-loop')?.config).toBeUndefined()
    expect(rows.find(row => row.id === 'tool-fs')?.config).toEqual({ read: false, readImage: true, write: false, edit: false })
    expect(rows.find(row => row.id === 'compaction-basic')?.config).toBeUndefined()
    expect(rows.find(row => row.id === 'terminal-bash')).toMatchObject({
      disabled: { __jsExpr: "process.platform === 'win32'" },
    })
    expect(rows.find(row => row.id === 'terminal-pwsh')).toMatchObject({
      disabled: { __jsExpr: "process.platform !== 'win32'" },
      config: { shellDialect: 'pwsh', timeoutMs: 300000 },
    })
    expect(Object.keys(manifest.dependencies ?? {}).sort()).toEqual(
      [...new Set(rows.map(row => row.name).filter((name): name is string => name !== undefined).map(packageName))].sort(),
    )
  })
})
