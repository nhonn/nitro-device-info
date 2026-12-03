internal import Darwin
internal import Foundation
internal import UIKit

extension UIDevice {
  /// The hardware model, such as `iPhone17,3`. On a simulator, `uname` reports the Mac, so read the simulated model.
  var machineIdentifier: String {
    if let simulated = ProcessInfo.processInfo.environment["SIMULATOR_MODEL_IDENTIFIER"] {
      return simulated
    }
    var system = utsname()
    uname(&system)
    return withUnsafeBytes(of: &system.machine) { bytes in
      String(decoding: bytes.prefix { $0 != 0 }, as: UTF8.self)
    }
  }
}
