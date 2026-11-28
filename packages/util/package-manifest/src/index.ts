/**
 * Public package manifest and plugin display types, with no runtime exports.
 * @module @x1a0f3n9/dsh-package-manifest
 */

export type {
  ClientModuleStylesheetDescriptor,
  ClientModuleStyleContext,
  ClientModuleMeta,
  ClientModuleMetaFactory,
  ClientBundleRequire,
  ClientModuleFactory,
  DshClientModuleManifest,
} from './client-module.ts'

export type {
  DshBundleManifest,
  DshClientManifest,
  DshEnginesManifest,
  DshManifest,
  DshModuleFallbackManifest,
  DshPackageManifest,
  DshPluginCatalogEntry,
  DshProfileManifest,
  LocalizedText,
  PluginLocalizedMeta,
} from './types.ts'
