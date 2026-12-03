/**
 * The kind of device the app runs on.
 *
 * - `desktop`: an iPhone or iPad app running on a Mac, or an Android device in desktop mode.
 * - `unknown`: a device the platform does not classify, such as Apple Vision Pro.
 */
export type DeviceType = 'phone' | 'tablet' | 'tv' | 'desktop' | 'unknown'
