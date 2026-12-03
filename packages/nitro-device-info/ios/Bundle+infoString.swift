internal import Foundation

extension Bundle {
  func infoString(_ key: String) -> String? {
    return object(forInfoDictionaryKey: key) as? String
  }
}
