/** The service's Plugins page is the Forge panel's row page, not a generated Settings page. */
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, it } from 'vitest'
import AgentRegistry from '@x1a0f3n9/dsh-agent'
import LocalFileSystem from '@x1a0f3n9/dsh-fs-local'
import SandboxPolicyService from '@x1a0f3n9/dsh-sandbox-policy'
import PersistedSessionDataService from '@x1a0f3n9/dsh-session-data-persisted'
import SessionProjectionRegistry from '@x1a0f3n9/dsh-session-projection'
import LocalSubprocessRuntime from '@x1a0f3n9/dsh-subprocess-local'
import SystemPrompt from '@x1a0f3n9/dsh-system-prompt'
import WorkingDirectoryService from '@x1a0f3n9/dsh-working-directory'
import { omitsGeneratedPage } from '../../../settings/settings/tests/live-config.ts'
import WorktreeService from '../src/index.ts'
import { UnusedSandbox } from './harness.ts'

const cleanups: Array<() => Promise<void>> = []
afterEach(async () => {
  for (const cleanup of cleanups.splice(0).reverse()) await cleanup()
})

it('keeps its own instance off the generated Settings pages', async () => {
  const root = await mkdtemp(join(tmpdir(), 'dsh-worktree-settings-'))
  cleanups.push(() => rm(root, { recursive: true, force: true }))
  await omitsGeneratedPage(async (ctx) => {
    await ctx.plugin(PersistedSessionDataService)
    await ctx.plugin(SessionProjectionRegistry)
    await ctx.plugin(AgentRegistry)
    await ctx.plugin(SystemPrompt)
    await ctx.plugin(LocalFileSystem, { cwd: root })
    await ctx.plugin(LocalSubprocessRuntime)
    await ctx.plugin(UnusedSandbox)
    await ctx.plugin(SandboxPolicyService, { mode: 'danger-full-access', workspaceRoot: root })
    await ctx.plugin(WorkingDirectoryService)
    return ctx.plugin(WorktreeService)
  })
})
