# nitro-device-info

[![CI](https://github.com/nhonn/nitro-ui-device-info/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-ui-device-info/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-device-info)](https://www.npmjs.com/package/nitro-device-info)

**Read device, app, battery and memory information in [NitroUI](https://nitro-ui.com) apps on iOS and Android, with no permission prompt or privacy manifest entry.**

Built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.137`), with Swift and Kotlin implementations.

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

## FAQ

**How do I get the device model and OS version in a NitroUI app?**
Call `DeviceInfo.getDeviceDetails()` from `nitro-device-info`. It returns fields such as `modelName` (`iPhone 16 Pro`), `systemName` and `systemVersion`, read once and cached. See [Device details](https://nitro-device-info.otterspark.xyz/docs/guides/device-details).

**How do I read the battery level and Low Power Mode?**
Call `DeviceInfo.getPowerState()` for `batteryLevel` (0 to 1), `batteryState` and `lowPowerMode`, or subscribe with `DeviceInfo.addOnPowerStateChangedListener(listener)` and call `remove()` on the subscription to stop. See [Power state](https://nitro-device-info.otterspark.xyz/docs/guides/power-state).

**Does it need any permissions?**
No. It adds no Android manifest permission, no runtime prompt and no iOS required reason API declaration, so values that would need one, such as disk space, uptime, IP and MAC addresses, are left out. See [Privacy and permissions](https://nitro-device-info.otterspark.xyz/docs/guides/privacy).

**How is it different from react-native-device-info or expo-device?**
Those are React Native and Expo modules. `nitro-device-info` is a Nitro 1.0 module for NitroUI apps, linked by `nitro-ui prepare`, and exposes one `DeviceInfo` object whose methods are synchronous except `isLocationEnabled` and `getUserAgent`.

**Which versions does it support?**
It needs `nitro-ui-renderer` 0.3.0 or later and iOS 16 or later, and depends on the exact `nitro-core` nightly that NitroUI 0.3.0 through 0.7.0 pin, so those releases need no `overrides`.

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

Part of [OtterSpark OSS](https://oss.otterspark.xyz/).
