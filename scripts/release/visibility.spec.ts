/** Registry visibility polling for npm's automated-review and staged holds. */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { attempt, type CommandResult } from './process.ts'
import { registryVisibility, waitForRegistryVisibility } from './visibility.ts'

vi.mock('./process.ts', async importOriginal => ({
  ...await importOriginal<typeof import('./process.ts')>(),
  attempt: vi.fn(),
  isEntry: () => false,
}))

const SUCCESS: CommandResult = { status: 0, stdout: '', stderr: '' }
const ABSENT: CommandResult = { status: 1, stdout: '', stderr: 'npm error code E404' }

function manifest(version: string, tarball = `https://registry.npmjs.org/pkg/-/pkg-${version}.tgz`): CommandResult {
  return { ...SUCCESS, stdout: JSON.stringify({ version, 'dist.tarball': tarball }) }
}

let fetchMock: ReturnType<typeof vi.fn>

beforeEach(() => {
  vi.mocked(attempt).mockReset()
  fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('registry visibility', () => {
  it('reports a version visible once the manifest and tarball are served', async () => {
    vi.mocked(attempt).mockReturnValue(manifest('1.0.0'))
    fetchMock.mockResolvedValue({ ok: true })

    await expect(registryVisibility('pkg', '1.0.0')).resolves.toBe(true)

    expect(attempt).toHaveBeenCalledExactlyOnceWith('npm', [
      'view', 'pkg@1.0.0', 'version', 'dist.tarball', '--json', '--prefer-online',
    ])
    expect(fetchMock).toHaveBeenCalledOnce()
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('https://registry.npmjs.org/pkg/-/pkg-1.0.0.tgz')
    expect(init.method).toBe('HEAD')
    expect(init.signal).toBeInstanceOf(AbortSignal)
  })

  it('reports a tarball probe that does not answer as not visible', async () => {
    vi.mocked(attempt).mockReturnValue(manifest('1.0.0'))
    fetchMock.mockRejectedValue(new Error('network down'))

    await expect(registryVisibility('pkg', '1.0.0')).resolves.toBe(false)
  })

  it('reports a version whose tarball is not downloadable as not visible', async () => {
    vi.mocked(attempt).mockReturnValue(manifest('1.0.0'))
    fetchMock.mockResolvedValue({ ok: false })

    await expect(registryVisibility('pkg', '1.0.0')).resolves.toBe(false)
  })

  it('reports the registry E404 as not visible', async () => {
    vi.mocked(attempt).mockReturnValue(ABSENT)

    await expect(registryVisibility('pkg', '1.0.0')).resolves.toBe(false)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('reports manifest data for another version as not visible', async () => {
    vi.mocked(attempt).mockReturnValue(manifest('1.0.1'))

    await expect(registryVisibility('pkg', '1.0.0')).resolves.toBe(false)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('surfaces a registry failure other than a missing version', async () => {
    vi.mocked(attempt).mockReturnValue({ status: 1, stdout: '', stderr: 'npm error code E403' })

    await expect(registryVisibility('pkg', '1.0.0')).rejects.toThrow(/E403/u)
  })

  it('surfaces a non-JSON manifest response', async () => {
    vi.mocked(attempt).mockReturnValue({ ...SUCCESS, stdout: 'not json' })

    await expect(registryVisibility('pkg', '1.0.0')).rejects.toThrow('did not print JSON')
  })
})

describe('waiting for registry visibility', () => {
  it('returns as soon as a later check sees the version', async () => {
    const isVisible = vi.fn()
      .mockResolvedValueOnce(false)
      .mockResolvedValueOnce(false)
      .mockResolvedValueOnce(true)

    await waitForRegistryVisibility('pkg', '1.0.0', { timeoutMs: 60_000, pollMs: 0, isVisible })

    expect(isVisible).toHaveBeenCalledTimes(3)
    expect(isVisible).toHaveBeenCalledWith('pkg', '1.0.0')
  })

  it('fails with review and staging guidance once the budget runs out', async () => {
    const isVisible = vi.fn().mockResolvedValue(false)

    await expect(waitForRegistryVisibility('pkg', '1.0.0', { timeoutMs: 0, pollMs: 0, isVisible }))
      .rejects.toThrow(/not visible on npm after 0 minute\(s\).*stage list pkg/su)

    expect(isVisible).toHaveBeenCalledOnce()
  })
})
