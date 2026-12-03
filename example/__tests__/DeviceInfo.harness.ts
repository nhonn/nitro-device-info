import { DeviceInfo } from 'nitro-device-info'
import { describe, expect, it } from 'nitro-ui-harness'

describe('getDeviceDetails', () => {
  it('describes the example app', () => {
    const details = DeviceInfo.getDeviceDetails()
    expect(details.appName).toBe('example')
    expect(details.bundleId.length).toBeGreaterThan(0)
    expect(details.appVersion.length).toBeGreaterThan(0)
    expect(details.buildNumber.length).toBeGreaterThan(0)
  })

  it('returns the same cached object values on every call', () => {
    expect(DeviceInfo.getDeviceDetails()).toEqual(DeviceInfo.getDeviceDetails())
  })

  it('reports a test device', () => {
    const details = DeviceInfo.getDeviceDetails()
    // CI and local harness runs use a simulator or an emulator.
    expect(details.isEmulator).toBe(true)
    expect(details.isRooted).toBe(false)
    expect(details.model.length).toBeGreaterThan(0)
    expect(details.modelName.length).toBeGreaterThan(0)
    expect(details.deviceId.length).toBeGreaterThan(0)
    expect(details.deviceName.length).toBeGreaterThan(0)
    expect(details.systemVersion.length).toBeGreaterThan(0)
    expect(details.osBuildId.length).toBeGreaterThan(0)
    expect(details.supportedAbis.length).toBeGreaterThan(0)
    expect(details.totalMemory).toBeGreaterThan(0)
  })
})

describe('power', () => {
  it('returns a level between 0 and 1, or undefined', () => {
    const { batteryLevel } = DeviceInfo.getPowerState()
    if (batteryLevel !== undefined) {
      expect(batteryLevel).toBeGreaterThan(0)
      expect(batteryLevel).toBeLessThanOrEqual(1)
    }
  })

  it('removes a power state listener', () => {
    const subscription = DeviceInfo.addOnPowerStateChangedListener(() => {})
    subscription.remove()
    // Removing twice is harmless.
    subscription.remove()
  })
})

describe('runtime values', () => {
  it('reports used memory below the physical memory', () => {
    const used = DeviceInfo.getUsedMemory()
    expect(used).toBeGreaterThan(0)
    expect(used).toBeLessThan(DeviceInfo.getDeviceDetails().totalMemory)
  })

  it('reports a positive font scale', () => {
    expect(DeviceInfo.getFontScale()).toBeGreaterThan(0)
  })

  it('returns a stable vendor ID', () => {
    const vendorId = DeviceInfo.getVendorId()
    expect(vendorId).toBeDefined()
    expect(DeviceInfo.getVendorId()).toBe(vendorId)
  })

  it('resolves a browser user agent', async () => {
    const userAgent = await DeviceInfo.getUserAgent()
    expect(userAgent).toContain('Mozilla/5.0')
  })

  it('resolves whether location services are on', async () => {
    expect(typeof (await DeviceInfo.isLocationEnabled())).toBe('boolean')
  })
})
