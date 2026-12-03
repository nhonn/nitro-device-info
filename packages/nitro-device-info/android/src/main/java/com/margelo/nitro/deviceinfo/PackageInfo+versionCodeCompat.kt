package com.margelo.nitro.deviceinfo

import android.content.pm.PackageInfo
import android.os.Build

/** `longVersionCode` needs API 28; the package supports API 26. */
internal fun PackageInfo.versionCodeCompat(): Long =
  if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
    longVersionCode
  } else {
    @Suppress("DEPRECATION")
    versionCode.toLong()
  }
