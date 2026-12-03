internal import UIKit

extension DeviceType {
  init(idiom: UIUserInterfaceIdiom, isiOSAppOnMac: Bool) {
    if isiOSAppOnMac {
      self = .desktop
      return
    }
    switch idiom {
    case .phone: self = .phone
    case .pad: self = .tablet
    case .tv: self = .tv
    case .mac: self = .desktop
    default: self = .unknown
    }
  }
}
