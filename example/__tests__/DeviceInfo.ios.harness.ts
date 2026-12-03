import { DeviceInfo } from 'nitro-device-info'
import { expect, it } from 'nitro-ui-harness'

it('reports Apple details without Android-only fields', () => {
  const details = DeviceInfo.getDeviceDetails()
  expect(details.brand).toBe('Apple')
  expect(details.apiLevel).toBeUndefined()
  expect(details.productName).toBeUndefined()
  expect(details.osBuildFingerprint).toBeUndefined()
  expect(details.maxMemory).toBeUndefined()
})

it('names the simulated model from the model table', () => {
  // CI simulates an iPhone 17, which the table knows.
  const details = DeviceInfo.getDeviceDetails()
  expect(details.deviceType).toBe('phone')
  expect(details.modelName).not.toBe(details.model)
  expect(details.deviceYearClass).toBeGreaterThanOrEqual(2017)
})

it('declares no system features', () => {
  expect(DeviceInfo.getSystemFeatures()).toEqual([])
  expect(DeviceInfo.hasSystemFeature('android.hardware.nfc')).toBe(false)
})
