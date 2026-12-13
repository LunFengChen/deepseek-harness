/** Experimental package identities, publication policy, and npm names. */

/**
 * Experimental packages whose npm names omit the experimental prefix, by directory. Every new experimental package
 * belongs here so that promotion keeps its name; isolation checks and plugin-record ownership recognize an unprefixed
 * experimental name only through this map.
 */
export const EXPERIMENTAL_PACKAGE_NAME_EXCEPTIONS: Readonly<Record<string, string>> = {
  'packages/experimental/exec-host-local': '@x1a0f3n9/dsh-exec-host-local',
  'packages/experimental/exec-host-ssh-config': '@x1a0f3n9/dsh-exec-host-ssh-config',
  'packages/experimental/exec-host': '@x1a0f3n9/dsh-exec-host',
  'packages/experimental/exec-host-ssh': '@x1a0f3n9/dsh-exec-host-ssh',
  'packages/experimental/tool-exec-host': '@x1a0f3n9/dsh-tool-exec-host',
  'packages/experimental/app-cast': '@x1a0f3n9/dsh-app-cast',
  'packages/experimental/cua': '@x1a0f3n9/dsh-cua',
  'packages/experimental/cua-animations': '@x1a0f3n9/dsh-cua-animations',
  'packages/experimental/cua-bundle': '@x1a0f3n9/dsh-cua-bundle',
  'packages/experimental/cua-macos': '@x1a0f3n9/dsh-cua-macos',
  'packages/experimental/cua-mcp': '@x1a0f3n9/dsh-cua-mcp',
  'packages/experimental/cua-windows': '@x1a0f3n9/dsh-cua-windows',
  'packages/experimental/timeline': '@x1a0f3n9/dsh-timeline',
  'packages/experimental/frame-forwarding': '@x1a0f3n9/dsh-frame-forwarding',
  'packages/experimental/client-ui-office-frame-forwarding': '@x1a0f3n9/dsh-client-ui-office-frame-forwarding',
  'packages/experimental/office-frame-forwarding-bundle': '@x1a0f3n9/dsh-office-frame-forwarding-bundle',
  'packages/experimental/tool-session-query': '@x1a0f3n9/dsh-tool-session-query',
  'packages/experimental/session-title-all-prompts-llm': '@x1a0f3n9/dsh-session-title-all-prompts-llm',
  'packages/experimental/tool-terminal': '@x1a0f3n9/dsh-tool-terminal',
  'packages/experimental/terminal-panel': '@x1a0f3n9/dsh-terminal-panel',
  'packages/experimental/tool-ralph': '@x1a0f3n9/dsh-tool-ralph',
  'packages/experimental/skill-badge': '@x1a0f3n9/dsh-skill-badge',
  'packages/experimental/hook-protocol': '@x1a0f3n9/dsh-hook-protocol',
  'packages/experimental/hooks-claude-code': '@x1a0f3n9/dsh-hooks-claude-code',
  'packages/experimental/hooks-codex': '@x1a0f3n9/dsh-hooks-codex',
  'packages/experimental/webhook': '@x1a0f3n9/dsh-webhook',
  'packages/experimental/webhook-github': '@x1a0f3n9/dsh-webhook-github',
  'packages/experimental/forge-gitlab': '@x1a0f3n9/dsh-forge-gitlab',
  'packages/experimental/session-auto-resume': '@x1a0f3n9/dsh-session-auto-resume',
  'packages/experimental/im': '@x1a0f3n9/dsh-im',
  'packages/experimental/im-connector': '@x1a0f3n9/dsh-im-connector',
  'packages/experimental/im-connector-lark': '@x1a0f3n9/dsh-im-connector-lark',
  'packages/experimental/im-connector-qq': '@x1a0f3n9/dsh-im-connector-qq',
  'packages/experimental/client-ui-im-connector': '@x1a0f3n9/dsh-client-ui-im-connector',
  'packages/experimental/im-bundle': '@x1a0f3n9/dsh-im-bundle',
  'packages/experimental/im-session-commands': '@x1a0f3n9/dsh-im-session-commands',
  'packages/experimental/im-telegram-store': '@x1a0f3n9/dsh-im-telegram-store',
  'packages/experimental/speech-to-text-deepseek': '@x1a0f3n9/dsh-speech-to-text-deepseek',
  'packages/experimental/sandbox-policy-git': '@x1a0f3n9/dsh-sandbox-policy-git',
  'packages/experimental/client-ui-connectors': '@x1a0f3n9/dsh-client-ui-connectors',
  'packages/experimental/client-ui-exec-host': '@x1a0f3n9/dsh-client-ui-exec-host',
  'packages/experimental/text-to-speech': '@x1a0f3n9/dsh-text-to-speech',
  'packages/experimental/text-to-speech-deepseek': '@x1a0f3n9/dsh-text-to-speech-deepseek',
  'packages/experimental/read-aloud': '@x1a0f3n9/dsh-read-aloud',
  'packages/experimental/client-ui-read-aloud': '@x1a0f3n9/dsh-client-ui-read-aloud',
  'packages/experimental/read-aloud-bundle': '@x1a0f3n9/dsh-read-aloud-bundle',
  'packages/experimental/client-ui-sidechat': '@x1a0f3n9/dsh-client-ui-sidechat',
  'packages/experimental/client-ui-slot-inspector': '@x1a0f3n9/dsh-client-ui-slot-inspector',
  'packages/experimental/llm-mock': '@x1a0f3n9/dsh-llm-mock',
} satisfies Record<`packages/experimental/${string}`, `@x1a0f3n9/dsh-${string}`>

/** Legacy npm namespace, allowed only in `LEGACY_PREFIXED_EXPERIMENTAL_PACKAGE_DIRECTORIES`. */
export const EXPERIMENTAL_PACKAGE_NAME_PREFIX = '@x1a0f3n9/dsh-experimental-'

/** Existing experimental packages that keep the legacy prefix until a rename; this list must not grow. */
export const LEGACY_PREFIXED_EXPERIMENTAL_PACKAGE_DIRECTORIES: readonly string[] = [
  'packages/experimental/api-speech-to-text',
  'packages/experimental/auto-review',
  'packages/experimental/badge-skill-bundle',
  'packages/experimental/browser-use-chrome-devtools-mcp',
  'packages/experimental/browser-use-playwright-mcp',
  'packages/experimental/browser-use-runtime',
  'packages/experimental/browser-use-stagehand-native',
  'packages/experimental/claude-code-mods',
  'packages/experimental/client-ui-claude-code-mods',
  'packages/experimental/client-ui-cot-translation',
  'packages/experimental/client-ui-forge',
  'packages/experimental/client-ui-stats',
  'packages/experimental/client-ui-voice-input',
  'packages/experimental/computer-use-cua-driver-mcp',
  'packages/experimental/computer-use-cua-driver-native',
  'packages/experimental/cot-translation-bundle',
  'packages/experimental/forge',
  'packages/experimental/forge-bundle',
  'packages/experimental/forge-github',
  'packages/experimental/forge-session',
  'packages/experimental/inspector',
  'packages/experimental/inspector-profile',
  'packages/experimental/liveshare',
  'packages/experimental/liveshare-protocol',
  'packages/experimental/plugin-market-bundle',
  'packages/experimental/ralph-bundle',
  'packages/experimental/session-inspector',
  'packages/experimental/session-search',
  'packages/experimental/session-titles-bundle',
  'packages/experimental/speech-to-text',
  'packages/experimental/speech-to-text-sensevoice',
  'packages/experimental/subagent-oar',
  'packages/experimental/terminal-bundle',
  'packages/experimental/tool-subagent-oar',
  'packages/experimental/tool-worktree',
  'packages/experimental/translator',
  'packages/experimental/voice-input-bundle',
  'packages/experimental/webworker-packer',
  'packages/experimental/webworker-runtime',
  'packages/experimental/worktree',
]
const unprefixedNames = new Set(Object.values(EXPERIMENTAL_PACKAGE_NAME_EXCEPTIONS))

/**
 * Identify an experimental npm package independently of its installed directory.
 * @param name - complete npm package name, without a version or subpath.
 * @returns Whether the name uses the legacy prefix or appears in `EXPERIMENTAL_PACKAGE_NAME_EXCEPTIONS`.
 */
export function isExperimentalPackageName(name: string): boolean {
  return name.startsWith(EXPERIMENTAL_PACKAGE_NAME_PREFIX) || unprefixedNames.has(name)
}

/**
 * Find experimental identities in module ids, paths, subpaths, or npm alias specifications.
 * @param reference - package reference or bundler/runtime module identifier.
 * @returns Whether a delimited package name identifies an experimental capability.
 */
export function hasExperimentalPackageReference(reference: string): boolean {
  const normalized = reference.replaceAll('\\', '/')
  return [...normalized.matchAll(/(?:^|[/:\u0000])(@deepseek-ai\/[^/@?#:\s]+)(?=$|[/@?#:])/g)]
    .some(([, name]) => name !== undefined && isExperimentalPackageName(name))
}

/**
 * Derive the package-owned plugin record namespace without changing persisted names.
 * @param name - complete experimental npm package name.
 * @returns Capability suffix, or undefined for a non-experimental name.
 */
export function experimentalPackageRecordNamespace(name: string): string | undefined {
  if (!isExperimentalPackageName(name)) return undefined
  return name.slice(name.startsWith(EXPERIMENTAL_PACKAGE_NAME_PREFIX) ? EXPERIMENTAL_PACKAGE_NAME_PREFIX.length : '@x1a0f3n9/dsh-'.length)
}

/** Experimental packages excluded from public releases and npm baselines. */
export const PRIVATE_EXPERIMENTAL_PACKAGE_DIRECTORIES: readonly string[] = []

/**
 * Whether an experimental package publishes under the default-public policy.
 * @param directory - repository-relative package directory.
 * @param privateDirectories - experimental directories excluded from publication.
 * @returns Whether the package publishes with the dsh family.
 */
export function isPublicExperimentalPackageDirectory(
  directory: string,
  privateDirectories: readonly string[] = PRIVATE_EXPERIMENTAL_PACKAGE_DIRECTORIES,
): boolean {
  return /^packages\/experimental\/[^/]+$/.test(directory)
    && !privateDirectories.includes(directory)
}
