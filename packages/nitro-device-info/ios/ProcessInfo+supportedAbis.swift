internal import Foundation

extension ProcessInfo {
  /// The architecture this build runs as. iOS runs one architecture per process.
  static var supportedAbis: [String] {
    #if arch(arm64)
      return ["arm64"]
    #elseif arch(x86_64)
      return ["x86_64"]
    #else
      return []
    #endif
  }
}
