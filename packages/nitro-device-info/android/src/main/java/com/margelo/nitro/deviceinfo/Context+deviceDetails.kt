package com.margelo.nitro.deviceinfo

import android.app.ActivityManager
import android.content.Context
import android.os.Build
import android.provider.Settings

internal fun Context.deviceDetails(): DeviceDetails {
  val packageInfo = ownPackageInfo()
  val memory = ActivityManager.MemoryInfo()
  (getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager).getMemoryInfo(memory)
  val isEmulator = DeviceHeuristics.isEmulator()
  return DeviceDetails(
    brand = Build.BRAND,
    manufacturer = Build.MANUFACTURER,
    model = Build.MODEL,
    modelName = Build.MODEL,
    deviceId = Build.DEVICE,
    productName = Build.PRODUCT,
    deviceName = Settings.Global.getString(contentResolver, Settings.Global.DEVICE_NAME) ?: Build.MODEL,
    deviceType = deviceType(),
    deviceYearClass = DeviceYearClass.fromTotalMemory(memory.totalMem),
    supportedAbis = Build.SUPPORTED_ABIS,
    systemName = "Android",
    systemVersion = Build.VERSION.RELEASE,
    osBuildId = Build.DISPLAY,
    osBuildFingerprint = Build.FINGERPRINT,
    apiLevel = Build.VERSION.SDK_INT.toDouble(),
    appName = applicationInfo.loadLabel(packageManager).toString(),
    bundleId = packageName,
    appVersion = packageInfo.versionName ?: "",
    buildNumber = packageInfo.versionCodeCompat().toString(),
    installerPackageName = installerPackageName(),
    isEmulator = isEmulator,
    isRooted = !isEmulator && DeviceHeuristics.isRooted(),
    hasNotch = hasDisplayCutout(),
    hasDynamicIsland = false,
    totalMemory = memory.totalMem.toDouble(),
    maxMemory = Runtime.getRuntime().maxMemory().toDouble(),
  )
}
