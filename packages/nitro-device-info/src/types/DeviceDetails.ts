import type { DeviceType } from './DeviceType'

/**
 * Device and app values that stay the same while the app runs. They are read once and cached.
 *
 * @see {@linkcode DeviceInfo.getDeviceDetails}
 */
export interface DeviceDetails {
  /** The consumer brand: `Apple` on iOS, `Build.BRAND` on Android, for example `google`. */
  brand: string
  /** The manufacturer: `Apple` on iOS, `Build.MANUFACTURER` on Android, for example `Google`. */
  manufacturer: string
  /** The model: `UIDevice.model` on iOS (`iPhone`, `iPad`), `Build.MODEL` on Android (`Pixel 9`). */
  model: string
  /**
   * The marketing name, for example `iPhone 16 Pro`. On iOS it comes from a table of known models and falls back to
   * {@linkcode model} for models released after this version. On Android it is `Build.MODEL`.
   */
  modelName: string
  /**
   * The hardware identifier: the machine name on iOS (`iPhone17,3`, the simulated device's on a simulator),
   * `Build.DEVICE` on Android (`tokay`).
   */
  deviceId: string
  /** The product name (`Build.PRODUCT`, for example `tokay`). Absent on iOS. */
  productName?: string
  /**
   * The name the user gave the device. iOS 16 and later return the generic model (`iPhone`) unless the app has the
   * user-assigned device name entitlement. On Android, the device name setting, else `Build.MODEL`.
   */
  deviceName: string
  deviceType: DeviceType
  /**
   * The year a flagship device with similar performance was released, for tuning features to the hardware. On iOS,
   * the model's release year from the table of known models. On Android, an estimate from the physical memory.
   * Absent for iOS models the table does not know.
   */
  deviceYearClass?: number
  /** The CPU architectures the device runs, most preferred first, for example `arm64-v8a`. */
  supportedAbis: string[]
  /** The OS name: `iOS` or `iPadOS` on iOS, `Android` on Android. */
  systemName: string
  /** The OS version, for example `27.2` or `16`. */
  systemVersion: string
  /** The OS build: the kernel's OS version on iOS (`24A335`), `Build.DISPLAY` on Android. */
  osBuildId: string
  /** The build fingerprint (`Build.FINGERPRINT`). Absent on iOS. */
  osBuildFingerprint?: string
  /** The Android API level (`Build.VERSION.SDK_INT`). Absent on iOS. */
  apiLevel?: number
  /** The app's display name. */
  appName: string
  /** The bundle identifier on iOS, the application ID on Android. */
  bundleId: string
  /** The user-facing version: `CFBundleShortVersionString` on iOS, `versionName` on Android. */
  appVersion: string
  /** The build number: `CFBundleVersion` on iOS, `versionCode` on Android. */
  buildNumber: string
  /** The package name of the store that installed the app, for example `com.android.vending`. Absent on iOS and for sideloaded apps. */
  installerPackageName?: string
  /** Whether the app runs on the iOS simulator or an Android emulator. The Android check is a heuristic. */
  isEmulator: boolean
  /**
   * Whether the device looks jailbroken or rooted. This is a heuristic that a determined user can defeat. Always
   * `false` on the iOS simulator and Android emulators, whose images look rooted.
   */
  isRooted: boolean
  /**
   * Whether the screen has a notch or another display cutout. On iOS, a Dynamic Island does not count. On Android,
   * read from the display on API 29 and later, `false` before.
   */
  hasNotch: boolean
  /** Whether the screen has a Dynamic Island, from the table of known models. Always `false` on Android. */
  hasDynamicIsland: boolean
  /** The device's physical memory in bytes. */
  totalMemory: number
  /** The most heap memory in bytes the app's Java runtime may use (`Runtime.maxMemory`). Absent on iOS. */
  maxMemory?: number
}
