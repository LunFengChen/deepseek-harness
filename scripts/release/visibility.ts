/**
 * Confirm that a version npm accepted is actually readable from the registry.
 *
 * `npm publish` exits 0 while npm's automated review or staged publishing still
 * holds the version: `npm view` answers E404 and the tarball 404s until review
 * finishes or a maintainer approves the stage. A release that counted such a
 * publish as done reports success for a version nobody can install, so the
 * publish step waits until the registry serves both the version metadata and
 * its tarball.
 */

import { setTimeout as sleep } from 'node:timers/promises'
import { attempt } from './process.ts'

/** How long npm may hold an accepted version before the release fails. */
export const VISIBILITY_TIMEOUT_MS = 45 * 60_000

/** Gap between two registry visibility checks. */
export const VISIBILITY_POLL_MS = 30_000

/** Longest a single tarball probe may take before that check counts as missing. */
const TARBALL_PROBE_TIMEOUT_MS = 30_000

/** How the publish step polls a version the registry has not served yet. */
export interface VisibilityOptions {
  /** Total time to wait for metadata and tarball, in milliseconds. */
  readonly timeoutMs?: number
  /** Gap between checks, in milliseconds. */
  readonly pollMs?: number
  /** One registry read; injectable for tests. */
  readonly isVisible?: (name: string, version: string) => Promise<boolean>
}

/**
 * One registry read: version metadata plus a HEAD on the recorded tarball.
 * @param name - package name.
 * @param version - package version.
 * @returns True once npm serves both the manifest entry and the tarball.
 */
export async function registryVisibility(name: string, version: string): Promise<boolean> {
  const result = attempt('npm', ['view', `${name}@${version}`, 'version', 'dist.tarball', '--json', '--prefer-online'])
  if (result.status !== 0) {
    const output = `${result.stdout}${result.stderr}`
    if (output.includes('E404') || output.includes('404 Not Found')) return false
    throw new Error(`npm view ${name}@${version} failed:\n${output}`)
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(result.stdout)
  } catch {
    throw new Error(`npm view ${name}@${version} did not print JSON:\n${result.stdout}`)
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return false
  const record = parsed as Record<string, unknown>
  if (record['version'] !== version) return false
  const tarball = record['dist.tarball']
  if (typeof tarball !== 'string' || tarball === '') return false
  try {
    const response = await fetch(tarball, { method: 'HEAD', signal: AbortSignal.timeout(TARBALL_PROBE_TIMEOUT_MS) })
    return response.ok
  } catch {
    // A probe that does not answer is "not visible yet": the next check retries,
    // and a broken registry surfaces through the `npm view` read instead.
    return false
  }
}

/**
 * Wait until npm serves a version and its tarball.
 *
 * Fails with the review and staging guidance once the budget runs out: neither
 * npm's automated review nor a staged version can be cleared by publishing
 * again, so the operator must wait or approve the stage, then re-run the job.
 * @param name - package name.
 * @param version - package version.
 * @param options - timing and the registry read, overridable for tests.
 */
export async function waitForRegistryVisibility(
  name: string,
  version: string,
  options: VisibilityOptions = {},
): Promise<void> {
  const timeoutMs = options.timeoutMs ?? VISIBILITY_TIMEOUT_MS
  const pollMs = options.pollMs ?? VISIBILITY_POLL_MS
  const isVisible = options.isVisible ?? registryVisibility
  const deadline = Date.now() + timeoutMs
  for (;;) {
    if (await isVisible(name, version)) return
    if (Date.now() >= deadline) break
    await sleep(pollMs)
  }
  const minutes = String(Math.round(timeoutMs / 60_000))
  throw new Error(
    `${name}@${version} is not visible on npm after ${minutes} minute(s).`
    + ' npm accepts a publish and then holds the version while automated review runs, and a staged version'
    + ' waits for a maintainer to approve it; neither one keeps `npm publish` from exiting successfully.'
    + `\nOpen https://www.npmjs.com/package/${name}?activeTab=versions to check for a "Validating" version;`
    + ` if it is not there, run \`npx --yes npm@11.15.0 stage list ${name}\` and approve the matching stage.`
    + '\nDo not publish the version again. Re-run this job once the version and its tarball are downloadable.',
  )
}
