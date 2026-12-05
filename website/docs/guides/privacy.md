---
title: Privacy and permissions
description: Why nitro-device-info needs no permission, and which values it leaves out because of that.
---

# Privacy and permissions

Nothing the package reads needs a runtime permission, an Android manifest permission, or an iOS [required reason API](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files/describing-use-of-required-reason-api) declaration in a privacy manifest. Adding it adds no permission prompt and no privacy manifest entry.

## Not included

Values that need a permission, a required reason declaration, or no longer work are left out:

| Value                          | Why it is left out                 |
| ------------------------------ | ---------------------------------- |
| Carrier name                   | Always `--` since iOS 16.4         |
| IP and MAC addresses           | Android network permissions        |
| Whether sideloading is allowed | Android `REQUEST_INSTALL_PACKAGES` |
| Disk space                     | iOS required reason API            |
| Uptime                         | iOS required reason API            |
| Install and update times       | iOS required reason API            |

## Identifiers

`getVendorId()` is the only identifier the package returns:

- **iOS:** `identifierForVendor`. It is the same for every app from the same vendor on the device and changes when the user removes all of them. It is `undefined` before the user first unlocks the device after a restart.
- **Android:** `ANDROID_ID`, scoped to the app's signing key, so another app gets a different value. It needs no permission.

## Location

`isLocationEnabled()` reports whether location services are on for the device. It says nothing about whether the app is authorized to use them, and it does not request authorization.
