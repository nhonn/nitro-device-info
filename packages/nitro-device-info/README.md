# nitro-device-info

Device, app, power and memory information for [NitroUI](https://nitro-ui.com) apps. Built on Nitro 1.0 (`nitro-core`) with Swift and Kotlin implementations. Nothing it reads needs a runtime permission, a manifest permission, or an iOS privacy manifest reason.

## Install

```sh
bun add nitro-device-info
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources into the Android runtime library.

The package depends on `nitro-core` `1.0.0-alpha.nightly.138.g43e09c161101` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, so an app whose NitroUI release pins another nightly (NitroUI 0.3.0 and 0.4.0 pin `.137`) must override both packages in its `package.json`:

```json
"overrides": {
  "nitro-core": "1.0.0-alpha.nightly.138.g43e09c161101",
  "nitrogen": "1.0.0-alpha.nightly.138.g43e09c161101"
}
```

## Usage

```tsx
import { DeviceInfo } from 'nitro-device-info'

const { modelName, deviceType, systemName, systemVersion, appVersion } =
  DeviceInfo.getDeviceDetails()
const { batteryLevel, batteryState, lowPowerMode } = DeviceInfo.getPowerState()

const subscription = DeviceInfo.addOnPowerStateChangedListener((state) => {
  console.log(state.batteryState)
})
subscription.remove()

const userAgent = await DeviceInfo.getUserAgent()
```

## API

| Method                                     | Returns                                                                                                      |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `getDeviceDetails()`                       | `DeviceDetails`: values that stay the same while the app runs, read once and cached.                         |
| `getPowerState()`                          | `PowerState`: `batteryLevel` (0 to 1, or `undefined`), `batteryState`, `lowPowerMode`.                       |
| `addOnPowerStateChangedListener(listener)` | A `ListenerSubscription`. The listener runs when a `PowerState` field changes; call `remove()` to stop.      |
| `getUsedMemory()`                          | Physical memory the app uses: the memory footprint on iOS, the proportional set size on Android.             |
| `getFontScale()`                           | The user's text size relative to the default, such as `1.3`.                                                 |
| `getVendorId()`                            | `identifierForVendor` on iOS (`undefined` before the first unlock after a restart), `ANDROID_ID` on Android. |
| `isHeadphonesConnected()`                  | Whether wired or Bluetooth headphones are connected as an audio output.                                      |
| `isPasscodeSet()`                          | Whether the device has a passcode, PIN, pattern or password.                                                 |
| `isLocationEnabled()`                      | `Promise<boolean>`: whether location services are on. Says nothing about the app's authorization.            |
| `getUserAgent()`                           | `Promise<string>`: the platform web view's user agent. The first call loads the web view.                    |
| `getSystemFeatures()`                      | The features the device declares (`PackageManager.systemAvailableFeatures`). Empty on iOS.                   |
| `hasSystemFeature(feature)`                | Whether the device declares `feature`. Always `false` on iOS.                                                |

`DeviceDetails` fields:

| Field                          | iOS                                                                   | Android                                                      |
| ------------------------------ | --------------------------------------------------------------------- | ------------------------------------------------------------ |
| `brand`, `manufacturer`        | `Apple`                                                               | `Build.BRAND`, `Build.MANUFACTURER`                          |
| `model`                        | `UIDevice.model` (`iPhone`, `iPad`)                                   | `Build.MODEL` (`Pixel 9`)                                    |
| `modelName`                    | Marketing name from a model table (`iPhone 16 Pro`), else `model`     | `Build.MODEL`                                                |
| `deviceId`                     | Machine name (`iPhone17,3`), simulated one on a simulator             | `Build.DEVICE`                                               |
| `productName`                  | absent                                                                | `Build.PRODUCT`                                              |
| `deviceName`                   | `UIDevice.name`: the generic model on iOS 16+ without the entitlement | Device name setting, else `Build.MODEL`                      |
| `deviceType`                   | Interface idiom; `desktop` for iPhone and iPad apps on a Mac          | UI mode, TV and PC features, smallest width of 600 dp        |
| `deviceYearClass`              | Release year from the model table, absent for unknown models          | Estimate from physical memory                                |
| `supportedAbis`                | The architecture the build runs as                                    | `Build.SUPPORTED_ABIS`                                       |
| `systemName`, `systemVersion`  | `iOS` or `iPadOS`, `UIDevice.systemVersion`                           | `Android`, `Build.VERSION.RELEASE`                           |
| `osBuildId`                    | `kern.osversion` (`24A335`)                                           | `Build.DISPLAY`                                              |
| `osBuildFingerprint`           | absent                                                                | `Build.FINGERPRINT`                                          |
| `apiLevel`                     | absent                                                                | `Build.VERSION.SDK_INT`                                      |
| `appName`                      | `CFBundleDisplayName`, else `CFBundleName`                            | Application label                                            |
| `bundleId`                     | Bundle identifier                                                     | Application ID                                               |
| `appVersion`, `buildNumber`    | `CFBundleShortVersionString`, `CFBundleVersion`                       | `versionName`, `versionCode`                                 |
| `installerPackageName`         | absent                                                                | Installing package, absent when sideloaded                   |
| `isEmulator`                   | Simulator build                                                       | Build fingerprint heuristic                                  |
| `isRooted`                     | Jailbreak file and sandbox heuristic, `false` on a simulator          | `su` binaries and `test-keys`, `false` on an emulator        |
| `hasNotch`, `hasDynamicIsland` | From the model table                                                  | Display cutout on API 29+; `hasDynamicIsland` always `false` |
| `totalMemory`                  | `ProcessInfo.physicalMemory`                                          | `ActivityManager.MemoryInfo.totalMem`                        |
| `maxMemory`                    | absent                                                                | `Runtime.maxMemory`                                          |

Sizes are bytes.

## Not included

Values that need a permission, an iOS [required reason API](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files/describing-use-of-required-reason-api) declaration, or no longer work are left out: carrier name (always `--` since iOS 16.4), IP and MAC addresses (Android network permissions), whether sideloading is allowed (Android `REQUEST_INSTALL_PACKAGES`), disk space, uptime, and install or update times.

## License

MIT
