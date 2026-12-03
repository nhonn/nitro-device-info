package com.margelo.nitro.deviceinfo

import android.app.KeyguardManager
import android.content.Context
import android.os.Debug
import android.provider.Settings
import android.webkit.WebSettings
import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.AndroidHost

/** NitroUI runs JavaScript on the main thread, so every entry point runs there. */
@Keep
@DoNotStrip
class HybridDeviceInfo : HybridDeviceInfoSpec() {
  companion object : HybridDeviceInfoSpec.Companion {
    /** NitroUI attaches the host before it runs JavaScript. */
    private val context: Context
      get() = AndroidHost.context.applicationContext

    private val details: DeviceDetails by lazy { context.deviceDetails() }

    override fun getDeviceDetails(): DeviceDetails = details

    override fun getPowerState(): PowerState = context.powerState()

    override fun addOnPowerStateChangedListener(listener: Callback<(state: PowerState) -> Unit>): ListenerSubscription =
      PowerStateObserver.add(context, listener)

    override fun getUsedMemory(): Double {
      val memory = Debug.MemoryInfo()
      Debug.getMemoryInfo(memory)
      return memory.totalPss * 1024.0
    }

    override fun getFontScale(): Double = context.resources.configuration.fontScale.toDouble()

    // ANDROID_ID is scoped to the app's signing key and needs no permission.
    @Suppress("HardwareIds")
    override fun getVendorId(): String? = Settings.Secure.getString(context.contentResolver, Settings.Secure.ANDROID_ID)

    override fun isHeadphonesConnected(): Boolean = context.isHeadphonesConnected()

    override fun isPasscodeSet(): Boolean =
      (context.getSystemService(Context.KEYGUARD_SERVICE) as KeyguardManager).isDeviceSecure

    override fun isLocationEnabled(): Promise<Boolean> = Promise.resolved(context.isLocationEnabled())

    // The first call loads the WebView provider, so it runs off the main thread.
    override fun getUserAgent(): Promise<String> = Promise.parallel { WebSettings.getDefaultUserAgent(context) }

    override fun getSystemFeatures(): Array<String> =
      context.packageManager.systemAvailableFeatures.mapNotNull { it.name }.toTypedArray()

    override fun hasSystemFeature(feature: String): Boolean = context.packageManager.hasSystemFeature(feature)
  }
}
