import { Context } from '@deepseek-ai/cordis'
import { onTestFinished } from 'vitest'
import SessionStore from '@x1a0f3n9/dsh-session-store'
import FileSystem from '@x1a0f3n9/dsh-fs-local'
import Subprocess from '@x1a0f3n9/dsh-subprocess-local'
import Sandbox from '@x1a0f3n9/dsh-sandbox-local'
import SandboxPolicy from '@x1a0f3n9/dsh-sandbox-policy'
import PersistedSessionDataService from '@x1a0f3n9/dsh-session-data-persisted'
import SessionProjections from '@x1a0f3n9/dsh-session-projection'
import type { SandboxMode } from '@x1a0f3n9/dsh-sandbox'
import NodeRuntime from '../src/index.ts'
import type { Config } from '../src/index.ts'

type Policy = { mode?: SandboxMode; workspaceRoot?: string }

/** Mount the provider with its exact configuration, without the per-call default that `mountRuntime` adds. */
export async function mountConfiguredRuntime(ctx: Context, config: Config, policy: Policy = {}) {
  onTestFinished(async () => { await ctx.fiber.dispose() })
  if (!ctx.get('sessions')) await ctx.plugin(SessionStore)
  if (!ctx.get('fs')) await ctx.plugin(FileSystem)
  if (!ctx.get('subprocess')) await ctx.plugin(Subprocess)
  if (!ctx.get('sandbox')) await ctx.plugin(Sandbox, {})
  if (!ctx.get('sessionData')) await ctx.plugin(PersistedSessionDataService)
  if (!ctx.get('sessionProjections')) await ctx.plugin(SessionProjections)
  if (!ctx.get('sandboxPolicy')) await ctx.plugin(SandboxPolicy, { mode: 'danger-full-access', ...policy })
  const fiber = await ctx.plugin(NodeRuntime, config)
  return { runtime: ctx.ptcRuntime as NodeRuntime, fiber }
}

/** Mount the provider; suites exercise function bodies unless the configuration names an execution mode. */
export async function mountRuntime(ctx: Context, config: Config = {}, policy: Policy = {}) {
  return mountConfiguredRuntime(ctx, { executionMode: 'per-call', ...config }, policy)
}
