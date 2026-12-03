import { Android, iOS, type HybridObject } from 'nitro-core'

import type { DeviceDetails } from './types/DeviceDetails'
import type { ListenerSubscription } from './types/ListenerSubscription'
import type { PowerState } from './types/PowerState'

export * from '#nitro/DeviceInfo'

/**
 * Reads device, app, power and memory information. None of it needs a runtime permission or an iOS privacy manifest
 * reason.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridDeviceInfo' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridDeviceInfo' } })
export declare class DeviceInfo extends HybridObject {
  /** Returns the values that stay the same while the app runs. They are read once and cached. */
  static getDeviceDetails(): DeviceDetails

  /** Returns the battery level, whether it charges, and whether power saving is on. */
  static getPowerState(): PowerState

  /**
   * Observes changes to the power state. The listener runs only when a {@linkcode PowerState} field changes.
   * Remove the returned subscription when observation is no longer needed.
   */
  static addOnPowerStateChangedListener(listener: (state: PowerState) => void): ListenerSubscription

  /** Returns the physical memory in bytes the app uses: the memory footprint on iOS, the proportional set size on Android. */
  static getUsedMemory(): number

  /** Returns the user's text size relative to the default, for example `1.3` for larger text. */
  static getFontScale(): number

  /**
   * Returns an identifier that stays the same for the app on this device: `identifierForVendor` on iOS, shared by apps
   * of the same vendor, `ANDROID_ID` on Android, scoped to the app's signing key.
   * Returns `undefined` on iOS before the user first unlocks the device after a restart.
   */
  static getVendorId(): string | undefined

  /** Returns whether wired or Bluetooth headphones are connected as an audio output. */
  static isHeadphonesConnected(): boolean

  /** Returns whether the device has a passcode, PIN, pattern or password set. */
  static isPasscodeSet(): boolean

  /** Returns whether location services are on for the device. It does not tell whether the app may use them. */
  static isLocationEnabled(): Promise<boolean>

  /** Returns the user agent of the platform's web view. The first call loads the web view. */
  static getUserAgent(): Promise<string>

  /** Returns the system features the device declares, such as `android.hardware.nfc`. Empty on iOS. */
  static getSystemFeatures(): string[]

  /** Returns whether the device declares the given system feature. Always `false` on iOS. */
  static hasSystemFeature(feature: string): boolean
}
