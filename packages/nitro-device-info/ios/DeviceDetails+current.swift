internal import Foundation
internal import UIKit

extension DeviceDetails {
  static func current() -> DeviceDetails {
    let device = UIDevice.current
    let bundle = Bundle.main
    let processInfo = ProcessInfo.processInfo
    let identifier = device.machineIdentifier
    let knownModel = DeviceModel.named(identifier)
    #if targetEnvironment(simulator)
      let isEmulator = true
    #else
      let isEmulator = false
    #endif
    return DeviceDetails(
      brand: "Apple",
      manufacturer: "Apple",
      model: device.model,
      modelName: knownModel?.name ?? device.model,
      deviceId: identifier,
      productName: nil,
      deviceName: device.name,
      deviceType: DeviceType(idiom: device.userInterfaceIdiom, isiOSAppOnMac: processInfo.isiOSAppOnMac),
      deviceYearClass: knownModel.map { Double($0.year) },
      supportedAbis: ProcessInfo.supportedAbis,
      systemName: device.systemName,
      systemVersion: device.systemVersion,
      osBuildId: processInfo.osBuildId,
      osBuildFingerprint: nil,
      apiLevel: nil,
      appName: bundle.infoString("CFBundleDisplayName") ?? bundle.infoString("CFBundleName") ?? "",
      bundleId: bundle.bundleIdentifier ?? "",
      appVersion: bundle.infoString("CFBundleShortVersionString") ?? "",
      buildNumber: bundle.infoString("CFBundleVersion") ?? "",
      installerPackageName: nil,
      isEmulator: isEmulator,
      isRooted: device.isJailbroken,
      hasNotch: knownModel?.cutout == .notch,
      hasDynamicIsland: knownModel?.cutout == .dynamicIsland,
      totalMemory: Double(processInfo.physicalMemory),
      maxMemory: nil
    )
  }
}
