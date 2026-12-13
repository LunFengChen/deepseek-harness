import { fixtureLive } from './fixtures.ts'
import { MemorySessionDataService } from '@x1a0f3n9/dsh-agent-loop-testkit'
import { describe, expect, it, onTestFinished } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import type { SessionId } from '@x1a0f3n9/dsh-session'
import SessionStore from '@x1a0f3n9/dsh-session-store'
import TypertRegistry from '@x1a0f3n9/dsh-typert-registry'
import { brandString } from '@x1a0f3n9/dsh-brand'

describe('Session Typert provider', () => {
  it('contributes live Session lookup in either service load order', async () => {
    const ctx = new Context()
    onTestFinished(async () => { await ctx.fiber.dispose() })
    const sessionFiber = ctx.plugin(SessionStore)
    await sessionFiber
    await ctx.plugin(MemorySessionDataService)
    await ctx.plugin(TypertRegistry)
    const session = (await fixtureLive(ctx, brandString<SessionId>('remote-session')))

    const lookup = ctx.typert.lookups.get('session')
    expect(lookup).toMatchObject({
      parameter: 'session',
      wire: 'sessionId',
      resource: 'session',
      hostTypeSymbol: '@x1a0f3n9/dsh-session#Session',
      wireTypeSymbol: '@x1a0f3n9/dsh-session/types#SessionId',
    })
    expect(lookup?.resolve(session.id)).toBe(session)

    await sessionFiber.dispose()
    expect(ctx.typert.lookups.get('session')).toBeUndefined()
  })
})
