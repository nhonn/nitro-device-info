internal import UIKit

extension UIFontMetrics {
  /// The body text size at the user's text size setting, relative to the default size.
  static var contentSizeScale: CGFloat {
    let defaultSize: CGFloat = 17
    let traits = UITraitCollection(preferredContentSizeCategory: UIApplication.shared.preferredContentSizeCategory)
    return UIFontMetrics(forTextStyle: .body).scaledValue(for: defaultSize, compatibleWith: traits) / defaultSize
  }
}
