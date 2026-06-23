# QuickQR Production Readiness Checklist

Use this checklist before submitting to the App Store or Google Play.

**App version:** 1.0.0  
**Android application ID:** `com.nexcraft.QuickQR`  
**iOS bundle ID:** `com.nexcraft.QuickQR`

---

## 1. Code quality & logging

| Item | Status | Notes |
|------|--------|-------|
| Debug `console.*` calls removed from app code | Done | No console usage in `src/` |
| Production Babel strips remaining console calls | Done | `babel-plugin-transform-remove-console` in production env |
| Error boundary shows user-friendly UI (no dev logging) | Done | `ErrorBoundary` no longer logs to console |
| Lint, typecheck, and tests pass | Verify | Run `npm run lint`, `npm run typecheck`, `npm test` |
| Unused dev dependencies removed | Done | `@react-native/new-app-screen` removed |

---

## 2. Performance

| Item | Status | Notes |
|------|--------|-------|
| Hermes enabled (Android + iOS) | Done | `hermesEnabled=true`, `USE_HERMES=true` |
| New Architecture enabled | Done | Required by Vision Camera v5 |
| Metro `inlineRequires` enabled | Done | Faster startup in release bundles |
| Android R8 minification enabled | Done | `minifyEnabled true` in release |
| Android resource shrinking enabled | Done | `shrinkResources true` in release |
| ProGuard rules for native libs | Done | SQLite, ML Kit, Vision Camera rules added |
| FlatList tuned for history screen | Done | `initialNumToRender`, `windowSize`, etc. |
| Release APK/AAB size reviewed | Verify | Build release and inspect artifact size |

**Optional:** Limit release ABIs to `armeabi-v7a,arm64-v8a` in `android/gradle.properties` to reduce APK size (drop x86 emulators from release builds).

---

## 3. Android permissions

| Permission | Required | Purpose |
|------------|----------|---------|
| `INTERNET` | Yes | External links, store URLs |
| `CAMERA` | Yes | Live QR/barcode scanning |
| `READ_MEDIA_IMAGES` | Yes | Gallery import (Android 13+) |
| `READ_EXTERNAL_STORAGE` (maxSdk 32) | Yes | Gallery import (Android 12 and below) |
| ~~`WRITE_EXTERNAL_STORAGE`~~ | Removed | App does not write to storage |

Camera hardware features are marked `required="false"` so the app installs on devices without a camera.

**Verify manually:**
- [ ] Fresh install → camera permission prompt on first scan
- [ ] Gallery import → photo permission prompt on Android (not on iOS PHPicker)
- [ ] Deny permissions → graceful error messages, no crashes

---

## 4. iOS permissions

| Key | Status | Purpose |
|-----|--------|---------|
| `NSCameraUsageDescription` | Done | Live scanning |
| `NSPhotoLibraryUsageDescription` | Done | Gallery import |
| ~~`NSPhotoLibraryAddUsageDescription`~~ | Removed | App does not save to photo library |
| Podfile: Camera + PhotoLibrary only | Done | `PhotoLibraryAddOnly` removed |

**Verify manually:**
- [ ] Camera permission prompt on first scan
- [ ] Photo picker opens without extra permission on iOS
- [ ] Settings → Privacy shows only required permissions

---

## 5. App icons

| Platform | Status | Location |
|----------|--------|----------|
| Android launcher icons | Done | `android/app/src/main/res/mipmap-*/` |
| iOS App Store icon (1024×1024) | Done | `ios/QuickQR/Images.xcassets/AppIcon.appiconset/` |
| Source icon for regeneration | Done | `assets/icon-source.png` |

**Regenerate icons after design changes:**
```bash
npm run generate:icons
```

Use a **square** source image (`assets/icon-source.png`) when possible. The script center-crops non-square sources and applies a slight zoom (`ICON_ZOOM=1.12` by default) to remove edge padding. Override zoom if needed: `ICON_ZOOM=1.15 npm run generate:icons`.

**Before release:**
- [ ] Icons look correct on home screen (light + dark where applicable)
- [ ] iOS 1024×1024 icon has no transparency or rounded corners (Apple adds mask)
- [ ] Android adaptive icon tested on API 26+ devices

---

## 6. Splash screen

| Platform | Status | Details |
|----------|--------|---------|
| Android splash | Done | `SplashTheme` with brand background + QR logo vector |
| iOS launch screen | Done | Branded `LaunchScreen.storyboard` (no React Native footer) |
| Theme handoff | Done | `MainActivity` switches to `AppTheme` after launch |

**Verify manually:**
- [ ] Splash shows immediately on cold start
- [ ] No flash of wrong background when JS loads
- [ ] Splash matches app brand color (`#2563EB`)

---

## 7. Release build configuration

### Android

| Item | Status | Action required |
|------|--------|-----------------|
| Release signing config | Template ready | Copy `android/keystore.properties.example` → `android/keystore.properties` and add your keystore |
| Production keystore generated | **You** | `keytool -genkeypair -v -storetype PKCS12 -keystore release.keystore -alias quickqr -keyalg RSA -keysize 2048 -validity 10000` |
| Version code / name | Set | `versionCode 1`, `versionName 1.0.0` — increment for each store upload |
| Play Console app created | **You** | Register `com.nexcraft.QuickQR` |
| Privacy policy URL | **You** | Update `APP_PRIVACY_POLICY_URL` in `src/constants/app.ts` |
| Data safety form completed | **You** | Camera, photos (read-only), local SQLite history |

**Build commands:**
```bash
npm run android:release    # APK → android/app/build/outputs/apk/release/
npm run android:bundle     # AAB for Play Store → android/app/build/outputs/bundle/release/
```

### iOS

| Item | Status | Action required |
|------|--------|-----------------|
| Bundle identifier | Done | `com.nexcraft.QuickQR` |
| Marketing version | Done | `1.0.0` |
| Apple Developer account + signing | **You** | Configure team in Xcode → Signing & Capabilities |
| App Store Connect listing | **You** | Create app record, screenshots, description |
| App Store URL | **You** | Update `APP_STORE_URL` in `src/constants/app.ts` after approval |
| Privacy manifest | Done | `ios/QuickQR/PrivacyInfo.xcprivacy` |

**Build commands:**
```bash
npm run ios:release
# Or archive in Xcode: Product → Archive → Distribute App
```

---

## 8. Store metadata (manual)

- [ ] App name: **QuickQR**
- [ ] Short description / subtitle written
- [ ] Screenshots (phone + tablet if supporting iPad)
- [ ] Feature graphic (Play Store)
- [ ] Privacy policy URL live and linked in store listing
- [ ] Support email / contact URL
- [ ] Content rating questionnaire completed
- [ ] Export compliance (encryption) — typically "uses standard encryption only"

---

## 9. Pre-submission smoke test (release builds)

Install **release** builds on physical devices and verify:

- [ ] Cold start → splash → home screen
- [ ] Scan QR code with camera
- [ ] Import QR from gallery
- [ ] View result → copy, share, open URL
- [ ] History saves, loads, deletes, clears
- [ ] Settings: theme, share app, privacy policy link
- [ ] Airplane mode → app still scans (no network required for core flow)
- [ ] Rotate / background / resume during scan
- [ ] No red screen or dev menu in release build

---

## 10. CI / automation (recommended)

- [ ] Run `npm test`, `npm run lint`, `npm run typecheck` on every PR
- [ ] Build release AAB/IPA on tagged releases
- [ ] Store signing secrets in CI (not in repo)
- [ ] Bump `versionCode` / `CURRENT_PROJECT_VERSION` automatically

---

## Quick command reference

```bash
# Quality gates
npm run lint && npm run typecheck && npm test

# Regenerate icons
npm run generate:icons

# Android release (requires keystore.properties)
npm run android:bundle

# iOS release
npm run ios:release
```

---

## Remaining items before store submission

These cannot be completed in code alone:

1. **Create production Android keystore** and configure `android/keystore.properties`
2. **Replace placeholder URLs** in `src/constants/app.ts` (privacy policy, App Store ID)
3. **Configure Xcode signing** with your Apple Developer team
4. **Create store listings** with screenshots and descriptions
5. **Test release builds** on real devices (see section 9)
