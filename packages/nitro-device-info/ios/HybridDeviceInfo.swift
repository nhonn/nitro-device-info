internal import AVFAudio
internal import CoreLocation
internal import Foundation
internal import LocalAuthentication
internal import NitroModules
internal import UIKit

/// NitroUI runs JavaScript on the main thread, so every entry point runs there.
final class HybridDeviceInfo: HybridDeviceInfoSpec {
  private static let details = DeviceDetails.current()

  static func getDeviceDetails() throws -> DeviceDetails {
    return details
  }

  static func getPowerState() throws -> PowerState {
    return PowerState.current()
  }

  static func addOnPowerStateChangedListener(listener: any Callback<PowerState, Void>) throws -> ListenerSubscription {
    return PowerStateObserver.shared.add(listener)
  }

  static func getUsedMemory() throws -> Double {
    return try ProcessInfo.processInfo.memoryFootprint()
  }

  static func getFontScale() throws -> Double {
    return Double(UIFontMetrics.contentSizeScale)
  }

  static func getVendorId() throws -> String? {
    return UIDevice.current.identifierForVendor?.uuidString
  }

  static func isHeadphonesConnected() throws -> Bool {
    return AVAudioSession.sharedInstance().currentRoute.hasHeadphones
  }

  static func isPasscodeSet() throws -> Bool {
    return LAContext().canEvaluatePolicy(.deviceOwnerAuthentication, error: nil)
  }

  static func isLocationEnabled() throws -> any Promise<Bool> {
    // Apple warns that this call blocks, so it runs off the main thread.
    return .parallel { CLLocationManager.locationServicesEnabled() }
  }

  static func getUserAgent() throws -> any Promise<String> {
    return UserAgentReader.shared.read()
  }

  static func getSystemFeatures() throws -> [String] {
    return []
  }

  static func hasSystemFeature(feature: String) throws -> Bool {
    return false
  }
}
