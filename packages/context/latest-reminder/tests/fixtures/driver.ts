#!/usr/bin/env node
/** Test driver that sends two turns through one Headless Loader composition. */

import { resolveConfigPath } from '@x1a0f3n9/dsh-app-boot'
import { runFixtureTurn } from '@x1a0f3n9/dsh-loader-smoke'
import { bootProductionProfile } from '../../../../test-support/loader-smoke/tests/fixtures/production-profile.ts'

const configPath = process.argv[2]
if (configPath === undefined) throw new Error('latest-reminder driver requires a config path')

const ctx = await bootProductionProfile({
  binName: 'latest-reminder-e2e',
  profile: 'headless',
  overlayPaths: [resolveConfigPath(configPath, undefined)],
})
try {
  await runFixtureTurn(ctx, { task: 'first' })
  await runFixtureTurn(ctx, { task: 'second' })
} finally {
  await ctx.fiber.dispose()
}
