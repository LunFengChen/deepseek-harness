/**
 * The local execution-host provider as a fixture plugin. A profile row finds a bare package name only through the dsh
 * installation's dependency graph, which reaches `dsh-exec-host` and `dsh-tool-exec-host` through the Execution Host
 * bundle but not `dsh-exec-host-local`; this file imports it from this package's development dependencies.
 */
export * from '@x1a0f3n9/dsh-exec-host-local'
