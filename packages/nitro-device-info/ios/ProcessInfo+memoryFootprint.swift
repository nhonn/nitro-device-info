internal import Darwin
internal import Foundation
internal import NitroModules

extension ProcessInfo {
  /// The physical memory the process uses, as Xcode's memory gauge reports it.
  func memoryFootprint() throws -> Double {
    var info = task_vm_info_data_t()
    var count = mach_msg_type_number_t(MemoryLayout<task_vm_info_data_t>.size / MemoryLayout<integer_t>.size)
    let result = withUnsafeMutablePointer(to: &info) { pointer in
      pointer.withMemoryRebound(to: integer_t.self, capacity: Int(count)) { raw in
        task_info(mach_task_self_, task_flavor_t(TASK_VM_INFO), raw, &count)
      }
    }
    guard result == KERN_SUCCESS else {
      throw RuntimeError("Reading the memory footprint failed with kernel error \(result).")
    }
    return Double(info.phys_footprint)
  }
}
