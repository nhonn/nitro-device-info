package com.margelo.nitro.deviceinfo

import android.content.Context
import android.media.AudioDeviceInfo
import android.media.AudioManager
import android.os.Build

internal fun Context.isHeadphonesConnected(): Boolean {
  val types = buildSet {
    add(AudioDeviceInfo.TYPE_WIRED_HEADSET)
    add(AudioDeviceInfo.TYPE_WIRED_HEADPHONES)
    add(AudioDeviceInfo.TYPE_BLUETOOTH_A2DP)
    add(AudioDeviceInfo.TYPE_BLUETOOTH_SCO)
    add(AudioDeviceInfo.TYPE_USB_HEADSET)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) add(AudioDeviceInfo.TYPE_BLE_HEADSET)
  }
  val audioManager = getSystemService(Context.AUDIO_SERVICE) as AudioManager
  return audioManager.getDevices(AudioManager.GET_DEVICES_OUTPUTS).any { it.type in types }
}
