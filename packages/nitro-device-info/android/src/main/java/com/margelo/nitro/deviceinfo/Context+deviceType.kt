package com.margelo.nitro.deviceinfo

import android.app.UiModeManager
import android.content.Context
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.os.Build

/** ChromeOS runs Android apps with this feature. */
private const val CHROMEOS_FEATURE = "org.chromium.arc"

internal fun Context.deviceType(): DeviceType {
  val modeType = (getSystemService(Context.UI_MODE_SERVICE) as UiModeManager).currentModeType
  return when {
    modeType == Configuration.UI_MODE_TYPE_TELEVISION -> DeviceType.TV
    packageManager.hasSystemFeature(PackageManager.FEATURE_LEANBACK) -> DeviceType.TV
    modeType == Configuration.UI_MODE_TYPE_DESK -> DeviceType.DESKTOP
    Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1 && packageManager.hasSystemFeature(PackageManager.FEATURE_PC) ->
      DeviceType.DESKTOP
    packageManager.hasSystemFeature(CHROMEOS_FEATURE) -> DeviceType.DESKTOP
    modeType == Configuration.UI_MODE_TYPE_WATCH -> DeviceType.UNKNOWN
    resources.configuration.smallestScreenWidthDp >= 600 -> DeviceType.TABLET
    else -> DeviceType.PHONE
  }
}
