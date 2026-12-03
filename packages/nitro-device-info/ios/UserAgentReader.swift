internal import NitroModules
internal import WebKit

/// Reads the user agent from a short-lived web view on the main thread and caches it.
final class UserAgentReader {
  static let shared = UserAgentReader()

  private var cached: String?
  private var webView: WKWebView?
  private var pending: [Promise_swift__String] = []

  func read() -> any Promise<String> {
    if let cached {
      return Promise_swift__String.resolved(with: cached)
    }
    let promise = Promise_swift__String.pending()
    pending.append(promise)
    guard webView == nil else { return promise }
    let webView = WKWebView(frame: .zero)
    self.webView = webView
    webView.evaluateJavaScript("navigator.userAgent") { result, error in
      self.finish(userAgent: result as? String, error: error)
    }
    return promise
  }

  private func finish(userAgent: String?, error: (any Error)?) {
    webView = nil
    let promises = pending
    pending.removeAll()
    if let userAgent {
      cached = userAgent
      for promise in promises {
        promise.resolve(result: userAgent)
      }
    } else {
      let failure = error ?? RuntimeError("The web view returned no user agent.")
      for promise in promises {
        promise.reject(error: failure)
      }
    }
  }
}
