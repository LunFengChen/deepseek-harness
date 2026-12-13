import { describe, expect, it } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { PwshLocalExecutor } from '@x1a0f3n9/dsh-pwsh-local'
import LocalSubprocessRuntime from '@x1a0f3n9/dsh-subprocess-local'

describe('PwshLocalExecutor.program', () => {
  it('identifies the configured PowerShell executable', async () => {
    const ctx = new Context()
    await ctx.plugin(LocalSubprocessRuntime)
    await ctx.plugin(PwshLocalExecutor, { pwshPath: '/custom/pwsh' })
    try {
      expect(ctx.shell.program).toEqual({ dialect: 'pwsh', executable: '/custom/pwsh' })
    } finally {
      await ctx.fiber.dispose()
    }
  })
})
