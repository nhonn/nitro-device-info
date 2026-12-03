package com.margelo.nitro.deviceinfo

import android.content.Context
import android.location.LocationManager
import android.os.Build
import android.provider.Settings

internal fun Context.isLocationEnabled(): Boolean =
  if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
    (getSystemService(Context.LOCATION_SERVICE) as LocationManager).isLocationEnabled
  } else {
    @Suppress("DEPRECATION")
    Settings.Secure.getInt(contentResolver, Settings.Secure.LOCATION_MODE, Settings.Secure.LOCATION_MODE_OFF) !=
      Settings.Secure.LOCATION_MODE_OFF
  }
