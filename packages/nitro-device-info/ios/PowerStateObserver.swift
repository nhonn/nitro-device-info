internal import Foundation
internal import NitroModules
internal import UIKit

/// Multiplexes the power notifications to JavaScript listeners. It observes only while a listener exists.
final class PowerStateObserver {
  static let shared = PowerStateObserver()

  private var listeners: [UUID: any Callback<PowerState, Void>] = [:]
  private var observers: [any NSObjectProtocol] = []
  private var lastState: PowerState?

  func add(_ listener: any Callback<PowerState, Void>) -> ListenerSubscription {
    if listeners.isEmpty {
      start()
    }
    let id = UUID()
    listeners[id] = listener
    return ListenerSubscription(remove: .native { [weak self] in
      self?.remove(id)
    })
  }

  private func remove(_ id: UUID) {
    guard listeners.removeValue(forKey: id) != nil, listeners.isEmpty else { return }
    for observer in observers {
      NotificationCenter.default.removeObserver(observer)
    }
    observers.removeAll()
    lastState = nil
  }

  private func start() {
    lastState = PowerState.current()
    let names = [
      UIDevice.batteryLevelDidChangeNotification,
      UIDevice.batteryStateDidChangeNotification,
      Notification.Name.NSProcessInfoPowerStateDidChange,
    ]
    // Low Power Mode changes post on a background thread, so every notification is delivered on the main queue.
    observers = names.map { name in
      NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
        self?.emitIfChanged()
      }
    }
  }

  private func emitIfChanged() {
    let state = PowerState.current()
    guard state != lastState else { return }
    lastState = state
    let current = Array(listeners.values)
    for listener in current {
      listener.callAndForget(state)
    }
  }
}
