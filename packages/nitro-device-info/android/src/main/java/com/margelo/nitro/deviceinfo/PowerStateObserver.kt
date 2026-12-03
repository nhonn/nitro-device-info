package com.margelo.nitro.deviceinfo

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.PowerManager
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget

/**
 * Multiplexes the power broadcasts to JavaScript listeners. It observes only while a listener exists.
 * Listeners are added and removed on the JavaScript thread, the main thread, where broadcasts also arrive.
 */
internal object PowerStateObserver {
  private val listeners = LinkedHashMap<Any, Callback<(state: PowerState) -> Unit>>()
  private var receiver: BroadcastReceiver? = null
  private var lastState: PowerState? = null

  fun add(context: Context, listener: Callback<(state: PowerState) -> Unit>): ListenerSubscription {
    if (listeners.isEmpty()) start(context)
    val token = Any()
    listeners[token] = listener
    val remove: Callback<() -> Unit> =
      Callback.native {
        remove(context, token)
        Unit
      }
    return ListenerSubscription(remove)
  }

  private fun remove(context: Context, token: Any) {
    if (listeners.remove(token) == null || listeners.isNotEmpty()) return
    receiver?.let { context.unregisterReceiver(it) }
    receiver = null
    lastState = null
  }

  private fun start(context: Context) {
    lastState = context.powerState()
    val broadcastReceiver =
      object : BroadcastReceiver() {
        override fun onReceive(receiverContext: Context, intent: Intent) {
          // Battery broadcasts also report voltage and temperature changes, so emit only when the state differs.
          val battery = if (intent.action == Intent.ACTION_BATTERY_CHANGED) intent else null
          emitIfChanged(if (battery != null) context.powerState(battery) else context.powerState())
        }
      }
    receiver = broadcastReceiver
    val filter =
      IntentFilter().apply {
        addAction(Intent.ACTION_BATTERY_CHANGED)
        addAction(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED)
      }
    context.registerSystemReceiver(broadcastReceiver, filter)
  }

  private fun emitIfChanged(state: PowerState) {
    if (state == lastState) return
    lastState = state
    val current = listeners.values.toList()
    for (listener in current) listener.callAndForget(state)
  }
}
