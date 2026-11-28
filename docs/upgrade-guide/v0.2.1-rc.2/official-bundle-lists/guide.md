---
kind: upgrade-guide
description: "The bundle lists and profile templates move from @x1a0f3n9/dsh-app-boot to @x1a0f3n9/dsh-official-bundles."
---

# Import bundle lists from `@x1a0f3n9/dsh-official-bundles`

English | [中文](guide.zh.md)

## Change

`@x1a0f3n9/dsh-app-boot` no longer exports `PROFILE_TEMPLATES`, `ProfileTemplate`, `DEFAULT_PROFILE_BUNDLES`, `OPTIONAL_BUNDLES`, `ON_DEMAND_BUNDLES`, `OFFICIAL_ON_DEMAND_CATALOG`, or `OfficialBundleCatalogEntry`. The new published package `@x1a0f3n9/dsh-official-bundles` exports them with unchanged values and types. Code that imports any of these names from `@x1a0f3n9/dsh-app-boot` fails to compile or load. The `dsh` launcher, profiles, and bundle selection behave as before.

## Migration

1. Add `@x1a0f3n9/dsh-official-bundles` to the `dependencies` of each package that imports one of these names.
2. Change those imports from `@x1a0f3n9/dsh-app-boot` to `@x1a0f3n9/dsh-official-bundles`, for example `import { PROFILE_TEMPLATES } from '@x1a0f3n9/dsh-official-bundles'`. Keep importing every other name, such as `initProfile` or `loadProfile`, from `@x1a0f3n9/dsh-app-boot`.
3. Run your type check or build; it succeeds when no import of a moved name from `@x1a0f3n9/dsh-app-boot` remains. See the [package README](../../../../packages/util/official-bundles/README.md) for each list.
