/** The package names the plugin manager protects, hides, orders, or marks experimental. */

/**
 * Plugin packages the plugin manager refuses to disable or remove, because management itself needs them; a bundle that
 * contains one is read-only as well. Removing a name drops only this `management-required` refusal; the manager's own
 * entry, installation-carried bundles, and unaddressable rows stay protected by their own rules.
 */
export const PROTECTED_PLUGINS: ReadonlySet<string> = new Set([
  '@x1a0f3n9/dsh-plugin-manager', '@deepseek-ai/cordis-plugin-loader',
  '@deepseek-ai/cordis-plugin-include', '@x1a0f3n9/dsh-api-gateway',
  '@x1a0f3n9/dsh-host-webserver', '@x1a0f3n9/dsh-client-modules',
  '@x1a0f3n9/dsh-client-ui-plugin-manager',
  '@x1a0f3n9/dsh-host-plugin-inventory', '@x1a0f3n9/dsh-typert-registry',
  '@x1a0f3n9/dsh-api-remotes', '@x1a0f3n9/dsh-api-remote-access',
  '@deepseek-ai/cordis-plugin-timer', '@x1a0f3n9/dsh-client-connection',
  '@x1a0f3n9/dsh-host-frontend-static', '@x1a0f3n9/dsh-tools',
  '@x1a0f3n9/dsh-hmr',
])

/**
 * Built-in profile bundles, the standalone worktree tool, the Computer Use MCP profile
 * bundle, and the execution host option, which have no plugin manager page, also
 * while enabled. Their Host availability and activation stay intact, so a deployment's
 * configuration still enables them.
 */
export const HIDDEN_BUNDLES: ReadonlySet<string> = new Set([
  '@x1a0f3n9/dsh-base',
  '@x1a0f3n9/dsh-web-app',
  '@x1a0f3n9/dsh-desktop-host',
  '@x1a0f3n9/dsh-headless',
  '@x1a0f3n9/dsh-sdk-app',
  '@x1a0f3n9/dsh-sdk-preset',
  '@x1a0f3n9/dsh-acp-app',
  '@x1a0f3n9/dsh-sdk-minimal',
  '@x1a0f3n9/dsh-experimental-tool-worktree',
  '@x1a0f3n9/dsh-cua-mcp',
  '@x1a0f3n9/dsh-client-ui-exec-host',
])

/** Bundles whose plugin manager cards and details require the Desktop renderer. */
export const DESKTOP_ONLY_BUNDLES: ReadonlySet<string> = new Set([
  '@x1a0f3n9/dsh-office-frame-forwarding-bundle',
])

/**
 * The optional bundles the plugin manager's main and More lists rank first, in this order. {@link MORE_BUNDLES}, not
 * this list, decides whether a bundle appears on the main list.
 */
export const EXTENSION_BUNDLES: readonly string[] = [
  '@x1a0f3n9/dsh-cua-bundle',
  '@x1a0f3n9/dsh-experimental-voice-input-bundle',
  '@x1a0f3n9/dsh-read-aloud-bundle',
  '@x1a0f3n9/dsh-experimental-plugin-market-bundle',
]

/**
 * The optional bundles the plugin manager's main list leaves out until the profile enables them; its More list,
 * which includes every eligible bundle, ranks them last in this order.
 */
export const MORE_BUNDLES: readonly string[] = [
  '@x1a0f3n9/dsh-experimental-inspector-profile',
  '@x1a0f3n9/dsh-experimental-auto-review',
  '@x1a0f3n9/dsh-timeline',
  '@x1a0f3n9/dsh-experimental-terminal-bundle',
  '@x1a0f3n9/dsh-experimental-cot-translation-bundle',
  '@x1a0f3n9/dsh-experimental-session-search',
  '@x1a0f3n9/dsh-experimental-session-titles-bundle',
  '@x1a0f3n9/dsh-experimental-badge-skill-bundle',
  '@x1a0f3n9/dsh-experimental-ralph-bundle',
  '@x1a0f3n9/dsh-office-frame-forwarding-bundle',
  '@x1a0f3n9/dsh-session-auto-resume',
  '@x1a0f3n9/dsh-subagent-codex',
  '@x1a0f3n9/dsh-subagent-claude-code',
]

/** Official bundles the plugin manager marks with the Experimental badge. */
export const EXPERIMENTAL_BUNDLES: ReadonlySet<string> = new Set([
  '@x1a0f3n9/dsh-cua-bundle',
  '@x1a0f3n9/dsh-cua-mcp',
  '@x1a0f3n9/dsh-timeline',
  '@x1a0f3n9/dsh-experimental-terminal-bundle',
  '@x1a0f3n9/dsh-experimental-voice-input-bundle',
  '@x1a0f3n9/dsh-read-aloud-bundle',
  '@x1a0f3n9/dsh-experimental-auto-review',
  '@x1a0f3n9/dsh-experimental-inspector-profile',
  '@x1a0f3n9/dsh-experimental-forge-bundle',
  '@x1a0f3n9/dsh-experimental-tool-worktree',
  '@x1a0f3n9/dsh-experimental-cot-translation-bundle',
  '@x1a0f3n9/dsh-experimental-session-search',
  '@x1a0f3n9/dsh-experimental-session-titles-bundle',
  '@x1a0f3n9/dsh-experimental-badge-skill-bundle',
  '@x1a0f3n9/dsh-experimental-ralph-bundle',
  '@x1a0f3n9/dsh-experimental-plugin-market-bundle',
  '@x1a0f3n9/dsh-experimental-liveshare',
  '@x1a0f3n9/dsh-session-auto-resume',
  '@x1a0f3n9/dsh-client-ui-connectors',
  '@x1a0f3n9/dsh-client-ui-exec-host',
  '@x1a0f3n9/dsh-office-frame-forwarding-bundle',
])
