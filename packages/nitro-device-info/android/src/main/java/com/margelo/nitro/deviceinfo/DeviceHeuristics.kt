package com.margelo.nitro.deviceinfo

import android.os.Build
import java.io.File

/** Checks that guess from build properties and files. A determined user can defeat them. */
internal object DeviceHeuristics {
  private val suPaths =
    listOf(
      "/system/bin/su",
      "/system/xbin/su",
      "/sbin/su",
      "/su/bin/su",
      "/data/local/su",
      "/data/local/bin/su",
      "/data/local/xbin/su",
      "/system/sd/xbin/su",
      "/system/app/Superuser.apk",
      "/data/adb/magisk",
    )

  fun isEmulator(): Boolean =
    Build.FINGERPRINT.startsWith("generic") ||
      Build.FINGERPRINT.contains("emulator") ||
      Build.HARDWARE == "goldfish" ||
      Build.HARDWARE == "ranchu" ||
      Build.MODEL.contains("sdk_gphone") ||
      Build.PRODUCT.contains("sdk")

  fun isRooted(): Boolean = Build.TAGS?.contains("test-keys") == true || suPaths.any { File(it).exists() }
}
