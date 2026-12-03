package com.margelo.nitro.deviceinfo

import android.content.Context
import android.os.Build

internal fun Context.installerPackageName(): String? =
  if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
    packageManager.getInstallSourceInfo(packageName).installingPackageName
  } else {
    @Suppress("DEPRECATION")
    packageManager.getInstallerPackageName(packageName)
  }
