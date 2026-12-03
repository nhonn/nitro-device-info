/// A known Apple device: its marketing name, release year and screen cutout.
/// Covers the devices that run iOS 16, the minimum this package supports.
struct DeviceModel {
  let name: String
  let year: Int
  let cutout: ScreenCutout

  static func named(_ identifier: String) -> DeviceModel? {
    return models[identifier]
  }

  private static let models: [String: DeviceModel] = {
    var models: [String: DeviceModel] = [:]
    func add(_ identifiers: [String], _ name: String, _ year: Int, _ cutout: ScreenCutout = .none) {
      for identifier in identifiers {
        models[identifier] = DeviceModel(name: name, year: year, cutout: cutout)
      }
    }
    // iPhone
    add(["iPhone10,1", "iPhone10,4"], "iPhone 8", 2017)
    add(["iPhone10,2", "iPhone10,5"], "iPhone 8 Plus", 2017)
    add(["iPhone10,3", "iPhone10,6"], "iPhone X", 2017, .notch)
    add(["iPhone11,2"], "iPhone XS", 2018, .notch)
    add(["iPhone11,4", "iPhone11,6"], "iPhone XS Max", 2018, .notch)
    add(["iPhone11,8"], "iPhone XR", 2018, .notch)
    add(["iPhone12,1"], "iPhone 11", 2019, .notch)
    add(["iPhone12,3"], "iPhone 11 Pro", 2019, .notch)
    add(["iPhone12,5"], "iPhone 11 Pro Max", 2019, .notch)
    add(["iPhone12,8"], "iPhone SE (2nd generation)", 2020)
    add(["iPhone13,1"], "iPhone 12 mini", 2020, .notch)
    add(["iPhone13,2"], "iPhone 12", 2020, .notch)
    add(["iPhone13,3"], "iPhone 12 Pro", 2020, .notch)
    add(["iPhone13,4"], "iPhone 12 Pro Max", 2020, .notch)
    add(["iPhone14,4"], "iPhone 13 mini", 2021, .notch)
    add(["iPhone14,5"], "iPhone 13", 2021, .notch)
    add(["iPhone14,2"], "iPhone 13 Pro", 2021, .notch)
    add(["iPhone14,3"], "iPhone 13 Pro Max", 2021, .notch)
    add(["iPhone14,6"], "iPhone SE (3rd generation)", 2022)
    add(["iPhone14,7"], "iPhone 14", 2022, .notch)
    add(["iPhone14,8"], "iPhone 14 Plus", 2022, .notch)
    add(["iPhone15,2"], "iPhone 14 Pro", 2022, .dynamicIsland)
    add(["iPhone15,3"], "iPhone 14 Pro Max", 2022, .dynamicIsland)
    add(["iPhone15,4"], "iPhone 15", 2023, .dynamicIsland)
    add(["iPhone15,5"], "iPhone 15 Plus", 2023, .dynamicIsland)
    add(["iPhone16,1"], "iPhone 15 Pro", 2023, .dynamicIsland)
    add(["iPhone16,2"], "iPhone 15 Pro Max", 2023, .dynamicIsland)
    add(["iPhone17,3"], "iPhone 16", 2024, .dynamicIsland)
    add(["iPhone17,4"], "iPhone 16 Plus", 2024, .dynamicIsland)
    add(["iPhone17,1"], "iPhone 16 Pro", 2024, .dynamicIsland)
    add(["iPhone17,2"], "iPhone 16 Pro Max", 2024, .dynamicIsland)
    add(["iPhone17,5"], "iPhone 16e", 2025, .notch)
    add(["iPhone18,3"], "iPhone 17", 2025, .dynamicIsland)
    add(["iPhone18,1"], "iPhone 17 Pro", 2025, .dynamicIsland)
    add(["iPhone18,2"], "iPhone 17 Pro Max", 2025, .dynamicIsland)
    add(["iPhone18,4"], "iPhone Air", 2025, .dynamicIsland)
    // iPad
    add(["iPad6,11", "iPad6,12"], "iPad (5th generation)", 2017)
    add(["iPad7,5", "iPad7,6"], "iPad (6th generation)", 2018)
    add(["iPad7,11", "iPad7,12"], "iPad (7th generation)", 2019)
    add(["iPad11,6", "iPad11,7"], "iPad (8th generation)", 2020)
    add(["iPad12,1", "iPad12,2"], "iPad (9th generation)", 2021)
    add(["iPad13,18", "iPad13,19"], "iPad (10th generation)", 2022)
    add(["iPad15,7", "iPad15,8"], "iPad (A16)", 2025)
    // iPad Air
    add(["iPad11,3", "iPad11,4"], "iPad Air (3rd generation)", 2019)
    add(["iPad13,1", "iPad13,2"], "iPad Air (4th generation)", 2020)
    add(["iPad13,16", "iPad13,17"], "iPad Air (5th generation)", 2022)
    add(["iPad14,8", "iPad14,9"], "iPad Air 11-inch (M2)", 2024)
    add(["iPad14,10", "iPad14,11"], "iPad Air 13-inch (M2)", 2024)
    add(["iPad15,3", "iPad15,4"], "iPad Air 11-inch (M3)", 2025)
    add(["iPad15,5", "iPad15,6"], "iPad Air 13-inch (M3)", 2025)
    // iPad mini
    add(["iPad11,1", "iPad11,2"], "iPad mini (5th generation)", 2019)
    add(["iPad14,1", "iPad14,2"], "iPad mini (6th generation)", 2021)
    add(["iPad16,1", "iPad16,2"], "iPad mini (A17 Pro)", 2024)
    // iPad Pro
    add(["iPad6,7", "iPad6,8"], "iPad Pro 12.9-inch (1st generation)", 2015)
    add(["iPad6,3", "iPad6,4"], "iPad Pro 9.7-inch", 2016)
    add(["iPad7,1", "iPad7,2"], "iPad Pro 12.9-inch (2nd generation)", 2017)
    add(["iPad7,3", "iPad7,4"], "iPad Pro 10.5-inch", 2017)
    add(["iPad8,1", "iPad8,2", "iPad8,3", "iPad8,4"], "iPad Pro 11-inch (1st generation)", 2018)
    add(["iPad8,5", "iPad8,6", "iPad8,7", "iPad8,8"], "iPad Pro 12.9-inch (3rd generation)", 2018)
    add(["iPad8,9", "iPad8,10"], "iPad Pro 11-inch (2nd generation)", 2020)
    add(["iPad8,11", "iPad8,12"], "iPad Pro 12.9-inch (4th generation)", 2020)
    add(["iPad13,4", "iPad13,5", "iPad13,6", "iPad13,7"], "iPad Pro 11-inch (3rd generation)", 2021)
    add(["iPad13,8", "iPad13,9", "iPad13,10", "iPad13,11"], "iPad Pro 12.9-inch (5th generation)", 2021)
    add(["iPad14,3", "iPad14,4"], "iPad Pro 11-inch (4th generation)", 2022)
    add(["iPad14,5", "iPad14,6"], "iPad Pro 12.9-inch (6th generation)", 2022)
    add(["iPad16,3", "iPad16,4"], "iPad Pro 11-inch (M4)", 2024)
    add(["iPad16,5", "iPad16,6"], "iPad Pro 13-inch (M4)", 2024)
    add(["iPad17,1", "iPad17,2"], "iPad Pro 11-inch (M5)", 2025)
    add(["iPad17,3", "iPad17,4"], "iPad Pro 13-inch (M5)", 2025)
    return models
  }()
}
