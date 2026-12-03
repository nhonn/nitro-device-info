package com.margelo.nitro.deviceinfo

import android.content.Context
import android.hardware.display.DisplayManager
import android.os.Build
import android.view.Display

/** `Display.getCutout` needs API 29; older devices report no cutout. */
internal fun Context.hasDisplayCutout(): Boolean {
  if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return false
  val display = (getSystemService(Context.DISPLAY_SERVICE) as DisplayManager).getDisplay(Display.DEFAULT_DISPLAY)
  return display?.cutout != null
}
