package com.margelo.nitro.deviceinfo

import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.PowerManager

internal fun Context.powerState(): PowerState =
  // Registering no receiver returns the last battery broadcast without observing.
  powerState(registerSystemReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED)))

internal fun Context.powerState(battery: Intent?): PowerState {
  val level = battery?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
  val scale = battery?.getIntExtra(BatteryManager.EXTRA_SCALE, -1) ?: -1
  val status = battery?.getIntExtra(BatteryManager.EXTRA_STATUS, -1) ?: -1
  val plugged = battery?.getIntExtra(BatteryManager.EXTRA_PLUGGED, -1) ?: -1
  val batteryState = when {
    battery == null || status == BatteryManager.BATTERY_STATUS_UNKNOWN || status == -1 -> BatteryState.UNKNOWN
    status == BatteryManager.BATTERY_STATUS_CHARGING -> BatteryState.CHARGING
    plugged == 0 -> BatteryState.UNPLUGGED
    // Plugged in but not charging: full, or held at a charge limit.
    status == BatteryManager.BATTERY_STATUS_FULL || status == BatteryManager.BATTERY_STATUS_NOT_CHARGING -> BatteryState.FULL
    else -> BatteryState.UNPLUGGED
  }
  return PowerState(
    batteryLevel = if (level < 0 || scale <= 0) null else level.toDouble() / scale,
    batteryState = batteryState,
    lowPowerMode = (getSystemService(Context.POWER_SERVICE) as PowerManager).isPowerSaveMode,
  )
}
