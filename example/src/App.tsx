import { useCallback, useEffect, useState } from 'react'
import { DeviceInfo, type DeviceDetails, type PowerState } from 'nitro-device-info'
import {
  ScrollView,
  ScrollViewContent,
  Text,
  useColorScheme,
  useSafeAreaInsets,
  View,
} from 'nitro-ui-renderer'

import { Button } from './Button'

const gigabyte = 1024 ** 3
const megabyte = 1024 ** 2

function formatBytes(bytes: number): string {
  return `${(bytes / gigabyte).toFixed(1)} GB`
}

function optional(value: string | number | undefined): string {
  return value === undefined ? '-' : String(value)
}

function formatPower(state: PowerState): string {
  const level =
    state.batteryLevel === undefined ? 'unknown' : `${Math.round(state.batteryLevel * 100)}%`
  const lowPower = state.lowPowerMode ? ', low power' : ''
  return `${level}, ${state.batteryState}${lowPower}`
}

interface Reading {
  usedMemory: string
  fontScale: string
  vendorId: string
  headphones: string
  passcode: string
}

function read(): Reading {
  return {
    usedMemory: `${(DeviceInfo.getUsedMemory() / megabyte).toFixed(0)} MB`,
    fontScale: DeviceInfo.getFontScale().toFixed(2),
    vendorId: optional(DeviceInfo.getVendorId()),
    headphones: String(DeviceInfo.isHeadphonesConnected()),
    passcode: String(DeviceInfo.isPasscodeSet()),
  }
}

function describe(details: DeviceDetails): [string, string][] {
  return [
    ['Brand', details.brand],
    ['Manufacturer', details.manufacturer],
    ['Model', `${details.modelName} (${details.model})`],
    ['Device ID', details.deviceId],
    ['Product', optional(details.productName)],
    ['Device name', details.deviceName],
    ['Device type', details.deviceType],
    ['Year class', optional(details.deviceYearClass)],
    ['ABIs', details.supportedAbis.join(', ')],
    ['System', `${details.systemName} ${details.systemVersion} (${details.osBuildId})`],
    ['API level', optional(details.apiLevel)],
    ['App', details.appName],
    ['Bundle ID', details.bundleId],
    ['Version', `${details.appVersion} (${details.buildNumber})`],
    ['Installer', optional(details.installerPackageName)],
    ['Emulator', String(details.isEmulator)],
    ['Rooted', String(details.isRooted)],
    ['Notch', String(details.hasNotch)],
    ['Dynamic Island', String(details.hasDynamicIsland)],
    ['Memory', formatBytes(details.totalMemory)],
    ['Max app memory', details.maxMemory === undefined ? '-' : formatBytes(details.maxMemory)],
  ]
}

export function App() {
  const insets = useSafeAreaInsets()
  const colorScheme = useColorScheme()
  const textColor = colorScheme === 'dark' ? 'white' : 'black'
  const [details] = useState(() => DeviceInfo.getDeviceDetails())
  const [reading, setReading] = useState(read)
  const [power, setPower] = useState(() => DeviceInfo.getPowerState())
  const [locationEnabled, setLocationEnabled] = useState('…')
  const [userAgent, setUserAgent] = useState('…')
  const refresh = useCallback(() => setReading(read()), [])

  useEffect(() => {
    const subscription = DeviceInfo.addOnPowerStateChangedListener(setPower)
    return () => subscription.remove()
  }, [])

  useEffect(() => {
    DeviceInfo.isLocationEnabled().then(
      (enabled) => setLocationEnabled(String(enabled)),
      (error: unknown) => setLocationEnabled(String(error)),
    )
    DeviceInfo.getUserAgent().then(setUserAgent, (error: unknown) => setUserAgent(String(error)))
  }, [])

  const rows: [string, string][] = [
    ...describe(details),
    ['Power', formatPower(power)],
    ['Used memory', reading.usedMemory],
    ['Font scale', reading.fontScale],
    ['Vendor ID', reading.vendorId],
    ['Headphones', reading.headphones],
    ['Passcode set', reading.passcode],
    ['Location enabled', locationEnabled],
    ['User agent', userAgent],
  ]

  return (
    <ScrollView layout={{ flex: 1 }}>
      <ScrollViewContent
        layout={{
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text fontSize={28} fontWeight="bold" color={textColor}>
          Device Info
        </Text>
        {rows.map(([label, value]) => (
          <View key={label} layout={{ marginTop: 12 }}>
            <Text color={0x666666ff}>{label}</Text>
            <Text fontWeight="semibold" color={textColor}>
              {value}
            </Text>
          </View>
        ))}
        <Button title="Refresh" onPress={refresh} />
      </ScrollViewContent>
    </ScrollView>
  )
}
