/**
 * Whether the battery is charging.
 *
 * - `unknown`: the platform cannot tell, as on the iOS simulator.
 * - `full`: plugged in with a full battery.
 */
export type BatteryState = 'unknown' | 'unplugged' | 'charging' | 'full'
