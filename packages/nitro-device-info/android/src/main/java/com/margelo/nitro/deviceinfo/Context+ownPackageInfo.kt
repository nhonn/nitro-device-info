package com.margelo.nitro.deviceinfo

import android.content.Context
import android.content.pm.PackageInfo

internal fun Context.ownPackageInfo(): PackageInfo {
  // The flags overload needs API 33; this one works on every supported level.
  @Suppress("DEPRECATION")
  return packageManager.getPackageInfo(packageName, 0)
}
