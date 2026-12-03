internal import UIKit

extension BatteryState {
  init(_ state: UIDevice.BatteryState) {
    switch state {
    case .unplugged: self = .unplugged
    case .charging: self = .charging
    case .full: self = .full
    case .unknown: self = .unknown
    @unknown default: self = .unknown
    }
  }
}
