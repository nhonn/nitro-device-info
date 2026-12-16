---
title: Installation
description: Add nitro-device-info to a NitroUI app and check the nitro-core version.
---

# Installation

Add the package and let the NitroUI CLI link it:

```sh
bun add nitro-device-info
bun run nitro-ui prepare
```

`nitro-ui prepare` finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources into the Android runtime library.

## Peer dependency

The package needs `nitro-ui-renderer` 0.3.0 or later. On Android it reads the application context from the renderer's host, which NitroUI attaches before any JavaScript runs.

## `nitro-core` version

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly, the version that NitroUI 0.3.0 through 0.6.1 pin, so these releases need no `overrides`. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK.

If you added `nitro-core` and `nitrogen` overrides for `nitro-device-info` 0.1.1 or earlier, remove them when you update.

## Permissions

None. The package adds no Android manifest permission, needs no runtime prompt, and declares no iOS required reason API. See [Privacy and permissions](../guides/privacy.md) for what is left out because of that.

## Next

[Quick start](./quick-start.md).
