# Changelog

All notable changes to `nitro-device-info` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

### Changed

- The example app now uses NitroUI 0.7.0. The `nitro-ui-renderer` peer range `>=0.3.0` already covers it, and NitroUI 0.7.0 still pins `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`, so no API or native changes.

## [0.1.3-beta.1] - 2026-12-18

### Changed

- Releases are published from GitHub Actions through npm trusted publishing, with provenance, and mirrored to GitHub Packages as `@nhonn/nitro-device-info`.
- `repository`, `homepage` and `bugs` in `package.json` point to `nhonn/nitro-device-info`.

## [0.1.2] - 2026-12-16

### Changed

- `nitro-core` is pinned to nightly `.137`, the version that NitroUI 0.3.0 through 0.6.1 pin. Apps no longer need the `nitro-core` and `nitrogen` overrides and should remove them.
- The example app uses NitroUI 0.6.1. The `nitro-ui-renderer` peer range `>=0.3.0` already covers it; no API or native changes.
- Docs: removed the override instructions from the READMEs and the installation guide, and added upgrade steps for apps that still have the overrides.

## [0.1.1] - 2026-12-07

### Changed

- Verified with NitroUI 0.4.0. The `nitro-ui-renderer` peer range `>=0.3.0` already covers it; no API or native changes.
- Docs: NitroUI 0.4.0 still pins `nitro-core` nightly `.137`, so apps keep the `nitro-core` and `nitrogen` overrides.

## [0.1.0] - 2026-12-03

### Added

- `DeviceInfo` Nitro module for NitroUI apps, with Swift and Kotlin implementations.
- `getDeviceDetails`: brand, manufacturer, model, marketing name, hardware ID, product name, device name, device type, year class, CPU architectures, OS name, version, build ID and fingerprint, Android API level, app name, bundle ID, version, build number, installer, emulator and root flags, notch and Dynamic Island, physical memory and the Java heap limit.
- `getPowerState` and `addOnPowerStateChangedListener`: battery level, battery state and power saving.
- `getUsedMemory`, `getFontScale`, `getVendorId`, `isHeadphonesConnected`, `isPasscodeSet`, `isLocationEnabled`, `getUserAgent`, `getSystemFeatures` and `hasSystemFeature`.

[Unreleased]: https://github.com/nhonn/nitro-device-info/compare/v0.1.3-beta.1...HEAD
[0.1.3-beta.1]: https://github.com/nhonn/nitro-device-info/compare/v0.1.2...v0.1.3-beta.1
[0.1.2]: https://github.com/nhonn/nitro-ui-device-info/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/nhonn/nitro-ui-device-info/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/nhonn/nitro-ui-device-info/commits/v0.1.0
