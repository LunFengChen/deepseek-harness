import { mountWorkingDirectoryFixture } from '../../subagent/tests/working-directory-fixture.ts'
import { join } from 'node:path'
import * as JsonlSessionPersistence from '@x1a0f3n9/dsh-session-persistence-jsonl'
import { Context } from '@deepseek-ai/cordis'
import type { Agent } from '@x1a0f3n9/dsh-agent'
import AgentLoop from '@x1a0f3n9/dsh-agent-loop'
import { mountAgentLoopTestDependencies } from '@x1a0f3n9/dsh-agent-loop-testkit'
import { LocalBashExecutor } from '@x1a0f3n9/dsh-bash-local'
import * as BashEnvPlugin from '@x1a0f3n9/dsh-shell-env'
import LocalSubprocessRuntime from '@x1a0f3n9/dsh-subprocess-local'
import * as ToolBash from '@x1a0f3n9/dsh-tool-bash'
import * as LlmDeepSeek from '@x1a0f3n9/dsh-llm-deepseek-api-key'
import SubagentRuntime from '@x1a0f3n9/dsh-subagent'
import * as Spawn from '../src/index.ts'
import DeepSeekAuth from '@x1a0f3n9/dsh-deepseek-auth'
import * as ToolSubagent from '@x1a0f3n9/dsh-tool-subagent'

/**
 * Shared harness for the spawn-backend e2e: the full real stack (DeepSeek
 * adapter + real bash tool + the subagent tool bound to the spawn backend), so
 * a real parent agent can delegate to a real in-process child that does real
 * work (writes a file). Lives outside the *.e2e.ts pattern so importing it never
 * re-registers another file's tests.
 */
export async function spawnHarness(workdir: string): Promise<Context> {
  const ctx = new Context()
  // This harness installs only the global default persona, so both parent and
  // spawned children render it. It stays neutral for both roles; the
  // delegation nudge lives in the e2e's user prompt and the subagent tool's
  // own description.
  await mountAgentLoopTestDependencies(ctx, {
    workingDirectory: true,
    systemPrompt: { personaPrefix: 'You are a coding agent. Report only when the requested work is done.' },
  })
  await ctx.plugin(AgentLoop, { agents: [] })
  await ctx.plugin(DeepSeekAuth)
  await ctx.plugin(LlmDeepSeek)
  await ctx.plugin(LocalSubprocessRuntime)
  await ctx.plugin(BashEnvPlugin)
  await ctx.plugin(LocalBashExecutor, { cwd: workdir, timeoutMs: 30_000 })
  await ctx.plugin(ToolBash)
  await ctx.plugin(JsonlSessionPersistence, { root: join(workdir, '.sessions') })
  await mountWorkingDirectoryFixture(ctx)
  await ctx.plugin(SubagentRuntime)
  await ctx.plugin(Spawn, { providerName: 'spawn' })
  // The model-facing subagent tool, bound to the spawn backend.
  await ctx.plugin(ToolSubagent, { provider: 'spawn' })
  return ctx
}

export async function waitForIdle(ctx: Context, agent: Agent): Promise<void> {
  do {
    await agent.whenIdle()
  } while (await ctx.subagents.waitForTreeWork(agent))
}
