internal import Foundation
internal import UIKit

extension PowerState {
  static func current() -> PowerState {
    let device = UIDevice.current
    // Battery values read -1 and `.unknown` until monitoring is on. It stays on: it costs nothing without observers.
    device.isBatteryMonitoringEnabled = true
    let level = device.batteryLevel
    return PowerState(
      batteryLevel: level < 0 ? nil : Double(level),
      batteryState: BatteryState(device.batteryState),
      lowPowerMode: ProcessInfo.processInfo.isLowPowerModeEnabled
    )
  }
}
