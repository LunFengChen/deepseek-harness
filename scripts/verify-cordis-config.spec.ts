/**
 * The verify-cordis-config metadata contract: `disabled` is the one entry
 * metadata field whose `!!js` expression the Loader interpolates; every other
 * metadata field must stay static, and a disabled expression must parse.
 */

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  bundleManifestPaths,
  bundlePluginDependencyErrors,
  exclusivePlaneRowIds,
  metadataExpressionErrors,
  packageTestFixtureDependencyErrors,
  packageTestPluginDependencyErrors,
  presetPlaneProblems,
  resolvesToPackageSource,
} from './verify-cordis-config.ts'

describe('source-plane resolution of configured packages', () => {
  const pkg = join(tmpdir(), 'packages', 'client', 'ui-slots')

  it.each([
    ['a TypeScript source under src', 'src/index.ts'],
    ['the host runtime under src', 'src/index.js'],
    ['a TypeScript source outside src', 'examples/demo/index.ts'],
  ])('accepts %s', (_label, path) => {
    expect(resolvesToPackageSource(pkg, join(pkg, path))).toBe(true)
  })

  it.each([
    ['built declarations', 'lib/types/index.d.ts'],
    ['a built runtime entry', 'lib/index.js'],
    ['a declaration file outside src', 'types/index.d.ts'],
  ])('rejects %s', (_label, path) => {
    expect(resolvesToPackageSource(pkg, join(pkg, path))).toBe(false)
  })

  it('rejects another package and an unresolved specifier', () => {
    expect(resolvesToPackageSource(pkg, join(tmpdir(), 'packages', 'client', 'other', 'src', 'index.ts'))).toBe(false)
    expect(resolvesToPackageSource(pkg, undefined)).toBe(false)
  })
})

describe('verify-cordis-config metadata expressions', () => {
  it('accepts a disabled !!js expression', () => {
    const problems = metadataExpressionErrors(
      { id: 'tool-bash', name: '@x1a0f3n9/dsh-tool-bash', disabled: { __jsExpr: "process.platform === 'win32'" } },
      '[0]',
    )
    expect(problems).toEqual([])
  })

  it('rejects an expression in a static metadata field', () => {
    const problems = metadataExpressionErrors({ id: { __jsExpr: 'process.platform' }, name: 'pkg' }, '[0]')
    expect(problems).toContain('[0].id: !!js is not interpolated here')
  })

  it('rejects an expression nested below disabled (only the field itself interpolates)', () => {
    const problems = metadataExpressionErrors(
      { id: 'tool-bash', name: 'pkg', disabled: { when: { __jsExpr: 'process.platform' } } },
      '[0]',
    )
    expect(problems).toContain('[0].disabled.when: !!js is not interpolated here')
  })

  it('rejects a disabled expression that does not parse (the loader would fail the boot)', () => {
    const problems = metadataExpressionErrors(
      { id: 'tool-bash', name: 'pkg', disabled: { __jsExpr: 'process.platform ===' } },
      '[0]',
    )
    expect(problems.some(problem => problem.includes('[0].disabled: disabled expression does not parse'))).toBe(true)
  })
})

describe('workspace Bundle discovery and product dependency closures', () => {
  it('allows scoped executors on both planes while retaining other plugin rows', () => {
    expect([...exclusivePlaneRowIds([{ insert: [
      { id: 'native', name: '@x1a0f3n9/dsh-tool-registry-native' },
      { id: 'ptc', name: '@x1a0f3n9/dsh-tool-registry-ptc' },
      { id: 'tools', name: '@x1a0f3n9/dsh-tools' },
      { id: 'group', name: 'cordis:group', group: true, config: [
        { id: 'tool-registry-ptc', name: '@x1a0f3n9/dsh-tool-fs' },
      ] },
    ] }])]).toEqual(['tools', 'group', 'tool-registry-ptc'])
  })

  it('keeps each shipped preset row off the host plane of the compositions that mount presets', () => {
    expect(presetPlaneProblems(['packages/bundle/base', 'packages/bundle/web-app'])).toEqual([])
    expect(presetPlaneProblems(['packages/bundle/base', 'packages/bundle/sdk-app', 'packages/bundle/sdk-preset'])).toEqual([])
  })

  it('reports preset rows that a later layer inserts or switches back on', () => {
    // The SDK application inserts `time-context` on the host plane and switches `tool-plugin-manager` back on.
    const problems = presetPlaneProblems(['packages/bundle/base', 'packages/bundle/web-app', 'packages/bundle/sdk-app'])
    expect(problems).toContain('packages/bundle/web-app/presets/standard.patch.yml#standard: row "time-context" is also active in the host composition; a row belongs to exactly one plane')
    expect(problems).toContain('packages/bundle/web-app/presets/standard.patch.yml#standard: row "tool-plugin-manager" is also active in the host composition; a row belongs to exactly one plane')
    expect(problems.some(problem => problem.includes('row "tool-bash"'))).toBe(false)
  })

  it('discovers a Bundle outside packages/bundle from its manifest declaration', () => {
    const fixture = mkdtempSync(join(tmpdir(), 'dsh-bundle-discovery-'))
    try {
      const bundleDir = join(fixture, 'packages/subagent/example')
      const plainDir = join(fixture, 'packages/bundle/plain')
      mkdirSync(bundleDir, { recursive: true })
      mkdirSync(plainDir, { recursive: true })
      writeFileSync(join(bundleDir, 'package.json'), JSON.stringify({
        name: '@x1a0f3n9/dsh-subagent-example',
        dsh: { bundle: { patch: './cordis.patch.yml' } },
      }))
      writeFileSync(join(plainDir, 'package.json'), JSON.stringify({
        name: '@x1a0f3n9/dsh-plain',
      }))

      expect(bundleManifestPaths(fixture)).toEqual([
        'packages/subagent/example/package.json',
      ])
    } finally {
      rmSync(fixture, { recursive: true, force: true })
    }
  })

  it('allows a Bundle to mount itself but rejects an undeclared plugin package', () => {
    const manifestPath = 'packages/subagent/example/package.json'
    const file = 'packages/subagent/example/cordis.patch.yml'
    const manifest = {
      name: '@x1a0f3n9/dsh-subagent-example',
      dependencies: {},
    }
    const self = { file, name: '@x1a0f3n9/dsh-subagent-example' }
    expect(bundlePluginDependencyErrors(manifestPath, manifest, [self])).toEqual([])
    expect(bundlePluginDependencyErrors(manifestPath, {
      ...manifest, optionalDependencies: { '@x1a0f3n9/dsh-platform-plugin': 'workspace:*' },
    }, [{ file, name: '@x1a0f3n9/dsh-platform-plugin' }])).toEqual([])
    expect(bundlePluginDependencyErrors(manifestPath, manifest, [
      self,
      { file, name: '@x1a0f3n9/dsh-missing-plugin' },
    ])).toEqual([
      `${file}: @x1a0f3n9/dsh-missing-plugin must be declared in ${manifestPath} dependencies or optionalDependencies`,
    ])
  })
})

describe('package-owned Loader test dependency closures', () => {
  it('requires package test configs to declare each named plugin they load', () => {
    const manifestPath = 'packages/example/owner/package.json'
    const file = 'packages/example/owner/tests/fixtures/cordis.yml'
    const manifest = {
      name: '@x1a0f3n9/dsh-owner',
      dependencies: {},
      devDependencies: {
        '@x1a0f3n9/dsh-declared': 'workspace:^',
      },
    }
    expect(packageTestPluginDependencyErrors(manifestPath, manifest, [
      { file, name: '@x1a0f3n9/dsh-owner' },
      { file, name: '@x1a0f3n9/dsh-declared' },
      { file, name: '@x1a0f3n9/dsh-missing' },
    ])).toEqual([
      `${file}: @x1a0f3n9/dsh-missing must be declared in ${manifestPath} dependencies or devDependencies`,
    ])
  })

  it('requires executable package test fixtures to declare their bare imports', () => {
    const fixture = mkdtempSync(join(tmpdir(), 'dsh-package-test-entrypoint-'))
    try {
      const packageDir = join(fixture, 'packages/example/owner')
      const driverDir = join(packageDir, 'tests/fixtures/loader')
      mkdirSync(driverDir, { recursive: true })
      writeFileSync(join(packageDir, 'package.json'), JSON.stringify({
        name: '@x1a0f3n9/dsh-owner',
        devDependencies: {
          '@x1a0f3n9/dsh-declared': 'workspace:^',
        },
      }))
      writeFileSync(join(driverDir, 'driver.ts'), [
        "import '@x1a0f3n9/dsh-owner'",
        "import '@x1a0f3n9/dsh-declared'",
        "import '@x1a0f3n9/dsh-missing'",
      ].join('\n'))
      writeFileSync(join(driverDir, 'cordis.yml'), '[]\n')
      writeFileSync(join(driverDir, 'fixture.mjs'), "import '@x1a0f3n9/dsh-declared'\n")
      const unrelatedDir = join(packageDir, 'tests/fixtures/unrelated')
      mkdirSync(unrelatedDir, { recursive: true })
      writeFileSync(join(unrelatedDir, 'driver.ts'), "import '@x1a0f3n9/dsh-unrelated'\n")

      expect(packageTestFixtureDependencyErrors(fixture)).toEqual([
        'packages/example/owner/tests/fixtures/loader/driver.ts: '
        + '@x1a0f3n9/dsh-missing must be declared in '
        + 'packages/example/owner/package.json dependencies or devDependencies',
      ])
    } finally {
      rmSync(fixture, { recursive: true, force: true })
    }
  })

  it('fails loud when package-owned Loader fixtures disappear from the scan', () => {
    const fixture = mkdtempSync(join(tmpdir(), 'dsh-empty-package-test-entrypoint-'))
    try {
      expect(packageTestFixtureDependencyErrors(fixture)).toEqual([
        'package test fixture dependency scan found no package-owned Loader configs',
      ])
    } finally {
      rmSync(fixture, { recursive: true, force: true })
    }
  })
})
