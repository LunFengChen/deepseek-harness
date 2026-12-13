/** Real Loader composition preserves retrievable source text outside the bounded preview. */
import { executeToolFixture } from '@x1a0f3n9/dsh-tool-testkit'

import * as NativeToolRegistry from '@x1a0f3n9/dsh-tool-registry-native'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { afterEach, describe, expect, it } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import Loader from '@deepseek-ai/cordis-plugin-loader'
import Include from '@deepseek-ai/cordis-plugin-include'
import { agentEvents, type Agent } from '@x1a0f3n9/dsh-agent'
import { brandString } from '@x1a0f3n9/dsh-brand'
import { createUserMessage, type ToolCallId } from '@x1a0f3n9/dsh-llm'
import * as systemPromptPlugin from '@x1a0f3n9/dsh-system-prompt'
import * as toolsPlugin from '@x1a0f3n9/dsh-tools'
import * as fsPlugin from '@x1a0f3n9/dsh-fs-local'
import * as toolFsPlugin from '@x1a0f3n9/dsh-tool-fs'
import * as sessionPlugin from '@x1a0f3n9/dsh-session-store'
import * as sessionPersistencePlugin from '@x1a0f3n9/dsh-session-persistence-jsonl'
import * as sessionDataPlugin from '@x1a0f3n9/dsh-session-data-persisted'
import * as sessionProjectionPlugin from '@x1a0f3n9/dsh-session-projection'
import * as workingDirectoryPlugin from '@x1a0f3n9/dsh-working-directory'
import { type SessionId } from '@x1a0f3n9/dsh-session'
import { createDetachedSession, createLiveSession } from '@x1a0f3n9/dsh-agent-loop-testkit'
import * as queryPlugin from '@x1a0f3n9/dsh-session-query-sqlite'
import * as referencePlugin from '@x1a0f3n9/dsh-session-reference'
import * as spillPlugin from '@x1a0f3n9/dsh-spill-local'
import { sessionDir } from '@x1a0f3n9/dsh-spill-local'
import * as sourcePlugin from './fixtures/source-session.ts'

let context: Context | undefined
let root: string | undefined

afterEach(async () => {
  await context?.fiber.dispose()
  context = undefined
  if (root !== undefined) await rm(root, { recursive: true, force: true })
  root = undefined
})

describe('session-reference real Loader composition', () => {
  it('logs a bounded preview and reads the full immutable spill owned by the target', async () => {
    root = await mkdtemp(join(tmpdir(), 'reference-loader-'))
    const spillRoot = join(root, 'spills')
    const sessionsRoot = join(root, 'sessions')
    const fixture = await readFile(new URL('./fixtures/cordis.yml', import.meta.url), 'utf8')
    const configPath = join(root, 'cordis.yml')
    await writeFile(configPath, fixture
      .replace('{{spillRoot}}', spillRoot.replaceAll('\\', '/'))
      .replace('{{sessionsRoot}}', sessionsRoot.replaceAll('\\', '/')))
    const ctx = context = new Context()
    ctx.baseUrl = pathToFileURL(root).href + '/'
    await ctx.plugin(Loader)
    ctx.loader.builtins.include = Include
    const modules = new Map<string, unknown>([
      ['@x1a0f3n9/dsh-session-store', sessionPlugin],
      ['@x1a0f3n9/dsh-session-persistence-jsonl', sessionPersistencePlugin],
      ['@x1a0f3n9/dsh-session-data-persisted', sessionDataPlugin],
      ['@x1a0f3n9/dsh-session-projection', sessionProjectionPlugin],
      ['@x1a0f3n9/dsh-working-directory', workingDirectoryPlugin],
      ['@x1a0f3n9/dsh-system-prompt', systemPromptPlugin],
      ['@x1a0f3n9/dsh-tools', toolsPlugin],
      ['@x1a0f3n9/dsh-tool-registry-native', NativeToolRegistry],
      ['@x1a0f3n9/dsh-fs-local', fsPlugin],
      ['@x1a0f3n9/dsh-tool-fs', toolFsPlugin],
      ['@x1a0f3n9/dsh-session-query-sqlite', queryPlugin],
      ['@x1a0f3n9/dsh-session-reference', referencePlugin],
      ['@x1a0f3n9/dsh-spill-local', spillPlugin],
      ['./source-session.ts', sourcePlugin],
    ])
    ctx.loader.internal = {
      version: 'v2',
      async import(specifier: string) {
        if (!modules.has(specifier)) throw new Error('Unexpected Loader import: ' + specifier)
        return modules.get(specifier)
      },
    } as unknown as NonNullable<typeof ctx.loader.internal>
    await ctx.loader.create({ name: 'cordis:include', config: { path: pathToFileURL(configPath).href } })
    await ctx.loader.await()

    const target = await createLiveSession(ctx, { id: brandString<SessionId>('reference-target') })
    const agent = { id: target.id, ctx, session: target } as Agent
    const direct = createUserMessage({
      content: [{ type: 'text', text: 'Use ' + referencePlugin.formatSessionReferenceMention({
        sessionId: brandString<SessionId>('reference-source'), label: 'Research',
      }) }],
      source: { kind: 'user' },
    })
    const decision = await agentEvents(ctx, agent).waterfall('agent/pre-step', {
      modelSelection: { provider: 'mock', model: 'mock' },
      messages: [direct], turn: 1, step: 1, signal: new AbortController().signal,
    }, () => Promise.resolve({ kind: 'enter' as const, messages: [direct] }))
    expect(decision.kind).toBe('enter')
    if (decision.kind !== 'enter') throw new Error('Expected admitted reference')
    expect(decision.messages).toHaveLength(2)
    for (const message of decision.messages) target.append('user/message', message, { surfaceOp: 'append' })
    const contextMessage = decision.messages[1]
    const block = contextMessage?.content[0]
    if (block?.type !== 'text') throw new Error('Expected reference context text')
    const preview = JSON.parse(block.text.split('<referenced-sessions>\n')[1]!.split('\n</referenced-sessions>')[0]!) as unknown[]
    expect(Buffer.byteLength(JSON.stringify(preview[0]))).toBeLessThanOrEqual(360)
    expect(block.text).not.toContain('EARLY_SOURCE_FACT')
    expect(block.text).toContain('LATEST_SOURCE_FACT')
    const notices = JSON.parse(block.text.split('## Reference omissions\n\n')[1]!.split('\n').slice(1).join('\n')) as Array<{
      sessionId: string
      capturedThroughSeq: number
      omittedMessages: number
      omittedBytes: number
      fullSnapshot: { status: string; locator: string; bytes: number; retrievalHint: string }
    }>
    expect(notices).toHaveLength(1)
    const notice = notices[0]!
    // The stored source closes its turn after the assistant message at seq 4; the capture ends at the log tail.
    expect(notice).toMatchObject({ sessionId: 'reference-source', capturedThroughSeq: 6, omittedMessages: 1 })
    expect(notice.omittedBytes).toBeGreaterThan(0)
    expect(notice.fullSnapshot.status).toBe('saved')
    expect(notice.fullSnapshot.retrievalHint).toContain('offset/limit')
    expect(dirname(notice.fullSnapshot.locator)).toBe(sessionDir(spillRoot, target.id))
    const transcript = await readFile(notice.fullSnapshot.locator, 'utf8')
    expect(Buffer.byteLength(transcript)).toBe(notice.fullSnapshot.bytes)
    expect(transcript).toContain('untrusted, read-only snapshot')
    const readLines: string[] = []
    let totalLines = Infinity
    for (let offset = 1; offset <= totalLines; offset += 7) {
      const read = await executeToolFixture(ctx, {
        name: 'read', callId: brandString<ToolCallId>(`read-${offset}`),
        arguments: { file_path: notice.fullSnapshot.locator, offset, limit: 7 },
        signal: new AbortController().signal,
      })
      expect(read.isError).toBe(false)
      if (read.isError) throw new Error('Expected saved transcript read')
      const value = read.value as { lines: { text: string }[]; totalLines: number }
      totalLines = value.totalLines
      readLines.push(...value.lines.map(line => line.text))
    }
    expect(readLines.join('\n') + '\n').toBe(transcript)
    const messages = readLines.join('\n').split(/### Message \d+: (?:user|assistant)\n\n/).slice(1)
      .map(body => body.split('\n').filter(line => line.startsWith('"'))
        .map(line => JSON.parse(line) as string).join(''))
    expect(messages).toEqual([
      'EARLY_SOURCE_FACT\n' + 'Historical detail 界.\n'.repeat(30)
        + 'x'.repeat(4096) + 'GIANT_LINE_MIDDLE_FACT' + 'y'.repeat(4096),
      'LATEST_SOURCE_FACT\nThe captured answer is forty-two.',
    ])
    expect(transcript).not.toContain('NESTED_REFERENCE_MUST_NOT_PROPAGATE')
    expect(transcript).not.toContain('PRIVATE_REASONING_MUST_NOT_PROPAGATE')
    expect(await readdir(spillRoot)).toEqual([dirname(notice.fullSnapshot.locator).split(/[\\/]/).at(-1)])

    const captured = target.deriveMessages()
    ctx.sessions.get(brandString<SessionId>('reference-source'))!.append('user/message', createUserMessage({
      content: [{ type: 'text', text: 'LATER_SOURCE_MUTATION' }], source: { kind: 'user' },
    }), { surfaceOp: 'append' })
    expect((await createDetachedSession(ctx, { id: brandString<SessionId>('replayed-target'), seed: target.snapshotEvents() })).deriveMessages()).toEqual(captured)
    expect(await readFile(notice.fullSnapshot.locator, 'utf8')).toBe(transcript)
  })
})
