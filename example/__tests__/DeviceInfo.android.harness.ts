import { DeviceInfo } from 'nitro-device-info'
import { expect, it } from 'nitro-ui-harness'

it('reports the Android name and API level', () => {
  const details = DeviceInfo.getDeviceDetails()
  expect(details.systemName).toBe('Android')
  expect(details.apiLevel).toBeGreaterThanOrEqual(26)
  expect(details.productName).toBeDefined()
  expect(details.osBuildFingerprint).toBeDefined()
  expect(details.maxMemory).toBeGreaterThan(0)
  expect(details.deviceYearClass).toBeGreaterThanOrEqual(2010)
  expect(details.hasDynamicIsland).toBe(false)
})

it('reads the version from the Gradle build', () => {
  const details = DeviceInfo.getDeviceDetails()
  expect(details.bundleId).toBe('com.example.example')
  expect(details.appVersion).toBe('1.0')
  expect(details.buildNumber).toBe('1')
})

it('reports the system features the device declares', () => {
  const features = DeviceInfo.getSystemFeatures()
  expect(features.length).toBeGreaterThan(0)
  for (const feature of features.slice(0, 5)) {
    expect(DeviceInfo.hasSystemFeature(feature)).toBe(true)
  }
  expect(DeviceInfo.hasSystemFeature('com.example.not-a-feature')).toBe(false)
})
