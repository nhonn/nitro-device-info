import type { BatteryState } from './BatteryState'

/**
 * The battery and power-saving state.
 *
 * @see {@linkcode DeviceInfo.getPowerState}
 */
export interface PowerState {
  /** The battery charge from 0 to 1, or `undefined` when the platform cannot tell, as on the iOS simulator. */
  batteryLevel?: number
  batteryState: BatteryState
  /** Whether Low Power Mode on iOS or Battery Saver on Android is on. */
  lowPowerMode: boolean
}
