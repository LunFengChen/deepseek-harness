/** The bundle package names the dsh installation selects, offers, installs on demand, or retires. */

/** Installation-owned defaults used when a shipped profile is first opened. */
export interface ProfileTemplate {
  /** Ordered bundle layer list. */
  bundles: readonly string[]
}

/** The shipped profile templates auto-initialized on first use, by name. */
export const PROFILE_TEMPLATES: Record<string, ProfileTemplate> = {
  acp: {
    bundles: ['@x1a0f3n9/dsh-base', '@x1a0f3n9/dsh-acp-app'],
  },
  web: {
    bundles: ['@x1a0f3n9/dsh-base', '@x1a0f3n9/dsh-web-app'],
  },
  headless: {
    bundles: ['@x1a0f3n9/dsh-base', '@x1a0f3n9/dsh-headless'],
  },
  sdk: {
    bundles: ['@x1a0f3n9/dsh-base', '@x1a0f3n9/dsh-sdk-app'],
  },
  'sdk-preset': {
    bundles: ['@x1a0f3n9/dsh-base', '@x1a0f3n9/dsh-sdk-app', '@x1a0f3n9/dsh-sdk-preset'],
  },
  'sdk-minimal': {
    bundles: ['@x1a0f3n9/dsh-sdk-minimal'],
  },
}

/**
 * Installation-owned bundle tuples that an earlier release wrote into a shipped profile; app-boot replaces an exact
 * match with the {@link PROFILE_TEMPLATES} entry of the same name and leaves every other list untouched.
 */
export const INSTALLATION_OWNED_PROFILE_TUPLES: Readonly<Record<string, readonly string[]>> = {
  headless: ['@x1a0f3n9/dsh-base', '@x1a0f3n9/dsh-web-app', '@x1a0f3n9/dsh-headless'],
}

/** Bundles an earlier release shipped and the installation no longer carries; app-boot removes them from profiles. */
export const RETIRED_BUNDLES: ReadonlySet<string> = new Set([
  // The Web composition mounts Schedule itself
  // ([upgrade guide](../../../../docs/upgrade-guide/v0.2.0-rc.2/schedule-bundle-retired/guide.md)).
  '@x1a0f3n9/dsh-experimental-schedule-bundle',
  '@x1a0f3n9/dsh-experimental-agent-team-profile',
  // The Web composition mounts personalized recommendations itself
  // ([upgrade guide](../../../../docs/upgrade-guide/v0.2.2-rc.5/personalized-recommendations-bundle-retired/guide.md)).
  '@x1a0f3n9/dsh-personalized-recommendations',
  // The Web composition mounts the DeepSeek chat import row itself; the package stays installed as its plugin
  // ([upgrade guide](../../../../docs/upgrade-guide/v0.2.3-alpha.4/deepseek-chat-import-bundle-retired/guide.md)).
  '@x1a0f3n9/dsh-deepseek-chat-import',
])

/** The bundle list a `dsh plugin` init uses for a name with no shipped template. */
export const DEFAULT_PROFILE_BUNDLES: readonly string[] = ['@x1a0f3n9/dsh-base']

/**
 * The bundles the dsh installation ships for a person to switch on: each a
 * runtime dependency of the installation that declares `dsh.bundle.patch`,
 * an `icon`, and `./locale/*.json` display metadata, selected by no shipped
 * template, and offered switched off by the plugin manager when listed
 * ([rationale](../../../../.agents/notes/implemented/process/2026-09-15-shipped-optional-bundles.md),
 * [admission](../../../../.agents/notes/implemented/architecture/2026-09-21-experimental-capabilities-as-optional-bundles.md)).
 */
export const OPTIONAL_BUNDLES: readonly string[] = [
  '@x1a0f3n9/dsh-cua-bundle',
  '@x1a0f3n9/dsh-cua-mcp',
  '@x1a0f3n9/dsh-timeline',
  '@x1a0f3n9/dsh-office-frame-forwarding-bundle',
  '@x1a0f3n9/dsh-experimental-session-search',
  '@x1a0f3n9/dsh-experimental-ralph-bundle',
  '@x1a0f3n9/dsh-experimental-terminal-bundle',
  '@x1a0f3n9/dsh-experimental-badge-skill-bundle',
  '@x1a0f3n9/dsh-experimental-session-titles-bundle',
  '@x1a0f3n9/dsh-experimental-voice-input-bundle',
  '@x1a0f3n9/dsh-read-aloud-bundle',
  '@x1a0f3n9/dsh-experimental-cot-translation-bundle',
  '@x1a0f3n9/dsh-experimental-auto-review',
  '@x1a0f3n9/dsh-experimental-inspector-profile',
  '@x1a0f3n9/dsh-experimental-liveshare',
  '@x1a0f3n9/dsh-experimental-plugin-market-bundle',
  '@x1a0f3n9/dsh-experimental-tool-worktree',
  '@x1a0f3n9/dsh-experimental-forge-bundle',
  '@x1a0f3n9/dsh-session-auto-resume',
  '@x1a0f3n9/dsh-client-ui-connectors',
  '@x1a0f3n9/dsh-client-ui-exec-host',
]

/** Public DSH release members available through the ordinary on-demand bundle installer. */
export const ON_DEMAND_BUNDLES: readonly string[] = [
  '@x1a0f3n9/dsh-subagent-claude-code',
  '@x1a0f3n9/dsh-subagent-codex',
]

/**
 * The official connector bundles: public DSH release members published at the DSH version and installed separately.
 * The installation does not ship them, and the plugin manager does not list one until a profile installs it.
 * `OFFICIAL_CONNECTOR_CATALOG` embeds their metadata in this order.
 */
export const CONNECTOR_BUNDLES: readonly string[] = [
  '@x1a0f3n9/dsh-feishu',
  '@x1a0f3n9/dsh-wecom',
  '@x1a0f3n9/dsh-dingtalk',
  '@x1a0f3n9/dsh-tencent-meeting',
  '@x1a0f3n9/dsh-notion',
  '@x1a0f3n9/dsh-tencent-docs',
  '@x1a0f3n9/dsh-linear',
]
