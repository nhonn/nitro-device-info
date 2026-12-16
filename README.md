# nitro-device-info

[![CI](https://github.com/nhonn/nitro-ui-device-info/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-ui-device-info/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-device-info)](https://www.npmjs.com/package/nitro-device-info)

Device, app, battery, memory and storage information for [NitroUI](https://nitro-ui.com) apps, built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.137`).

```sh
bun add nitro-device-info
```

Requires `nitro-ui-renderer` 0.3.0 or later. Docs: [nitro-device-info.otterspark.xyz](https://nitro-device-info.otterspark.xyz). Setup and API: [package README](packages/nitro-device-info/README.md).

| Path                                                       | Contents                                                                                                                                                                                                                                               |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-device-info`](packages/nitro-device-info) | The published package: `DeviceInfo` spec, Swift and Kotlin implementations and Swift package. See its [README](packages/nitro-device-info/README.md).                                                                                                  |
| [`example`](example)                                       | A NitroUI app that shows every value, and the native harness tests.                                                                                                                                                                                    |
| [`website`](website)                                       | The Docusaurus documentation site, deployed to [nitro-device-info.otterspark.xyz](https://nitro-device-info.otterspark.xyz). Run `bun install && bun run start` in it.                                                                                 |
| [`.agents/skills`](.agents/skills)                         | Nitro and NitroUI agent skills from [margelo/react-native-skills](https://github.com/margelo/react-native-skills/tree/main/skills) and [margelo/nitro-ui](https://github.com/margelo/nitro-ui/tree/main/.agents/skills), pinned in `skills-lock.json`. |

## Develop

```sh
bun install          # links the workspace and prepares the example
bun run specs        # regenerates nitrogen/generated after a spec change
bun run lint
bun run format       # or format:check in CI
bun run typecheck
bun run test:ios     # native harness tests in the example app, on a booted simulator
bun run test:android # native harness tests in the example app, on a running emulator or device
bun run example ios  # or android: run the example app
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the pull request checklist, and the [changelog](packages/nitro-device-info/CHANGELOG.md) for releases.

`packages/nitro-device-info` pins `nitro-core` and `nitrogen` to the nightly that the NitroUI SDK in `example` uses. Update them together with the SDK.
