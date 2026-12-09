---
title: Contributing
description: Set up the repo, run the checks, and work on the docs site.
---

Bug reports, fixes and documentation improvements are welcome. Report a bug with the [bug template](https://github.com/nhonn/nitro-device-info/issues/new/choose).

## Set up

You need [Bun](https://bun.sh) 1.4.4 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```sh
bun install          # links the workspace, generates bindings and prepares the example
```

| Path                                                 | Contents                                                     |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| `packages/nitro-device-info/src`                     | The TypeScript API and the `DeviceInfo.nitro.ts` Nitro spec. |
| `packages/nitro-device-info/ios`                     | The Swift implementation.                                    |
| `packages/nitro-device-info/android/src/main/java/…` | The Kotlin implementation.                                   |
| `example`                                            | A NitroUI app that shows every value, and the native tests.  |
| `website`                                            | This documentation site.                                     |

After changing `DeviceInfo.nitro.ts` or a type in `src/types`, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request. Run them before you push:

```sh
bun run lint
bun run format:check   # `bun run format` fixes formatting
bun run typecheck
```

Native behaviour is covered by harness tests in `example/__tests__`; see [Example app](/docs/resources/example-app#native-harness-tests). Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`.

## Docs site

The site is a standalone [Astro Starlight](https://starlight.astro.build) project in `website/`, outside the root workspaces:

```sh
cd website
bun install
bun run dev          # dev server with hot reload
bun run check        # astro check
bun run build        # fails on broken links and anchors
```

When you change the public API, update `website/src/content/docs/docs/api/` and the package README together. The changelog page renders `packages/nitro-device-info/CHANGELOG.md` directly.
