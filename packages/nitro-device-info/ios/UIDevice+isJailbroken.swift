internal import Foundation
internal import UIKit

extension UIDevice {
  /// Looks for files jailbreaks install and for write access outside the sandbox. Always `false` on a simulator,
  /// which sees the Mac's file system.
  var isJailbroken: Bool {
    #if targetEnvironment(simulator)
      return false
    #else
      let paths = [
        "/Applications/Cydia.app",
        "/Applications/Sileo.app",
        "/var/jb",
        "/Library/MobileSubstrate/MobileSubstrate.dylib",
        "/bin/bash",
        "/usr/sbin/sshd",
        "/etc/apt",
        "/private/var/lib/apt",
      ]
      if paths.contains(where: { FileManager.default.fileExists(atPath: $0) }) {
        return true
      }
      let probe = "/private/nitro-device-info-\(UUID().uuidString)"
      do {
        try "".write(toFile: probe, atomically: false, encoding: .utf8)
        try? FileManager.default.removeItem(atPath: probe)
        return true
      } catch {
        return false
      }
    #endif
  }
}
