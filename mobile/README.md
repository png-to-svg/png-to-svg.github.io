# PNG to SVG for Android

React Native/Expo Android app for [png-to-svg.github.io](https://png-to-svg.github.io/). Conversion runs locally inside the device WebView. Generated files are passed to Android's native save/share sheet.

## Test on a physical Android phone

1. Install **Expo Go** from Google Play.
2. Connect the phone and computer to the same Wi-Fi network.
3. Run `npm start` in this directory.
4. Scan the QR code with Expo Go.

If device discovery is blocked, run `npx expo start --tunnel`.

## Test with Android Emulator

1. Install Android Studio and create an Android Virtual Device.
2. Start the emulator.
3. Run `npm run android` in this directory.

## Create an installable APK

```sh
npm install --global eas-cli
eas login
eas build --platform android --profile preview
```

The `preview` profile produces an APK for direct installation.

## Build for Google Play

```sh
eas build --platform android --profile production
```

The production profile produces an Android App Bundle (`.aab`). Before submission, replace the placeholder Expo icons in `assets/`, prepare screenshots, a privacy-policy URL, store description, content rating, and a Google Play developer account.

For every release, test file selection, PNG-to-SVG tracing, embed mode, downloads, Android back navigation, external links, and offline recovery on a real device.
