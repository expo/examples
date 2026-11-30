# Install staging and production side by side

This Expo SDK 57 app uses two application IDs. One prebuild creates both Xcode schemes and both Android product flavors. Each installed app displays its native name and identifier.

## Launch your own

[![Launch with Expo](https://github.com/expo/examples/blob/master/.gh-assets/launch.svg?raw=true)](https://launch.expo.dev/?github=https://github.com/expo/examples/tree/master/with-native-variants)

## Run the example

Copy this folder into its own directory. From that directory, install the dependencies and generate the native projects:

```sh
npm install
npx expo prebuild
```

For the SDK 57 template, use an iOS 26 simulator or [enable scene support](https://github.com/expo/fyi/blob/main/ios-scene-lifecycle.md) for iOS 27.

On iOS, open `ios/Variants.xcworkspace` in Xcode. Run the `Variants-Production` scheme, then run `Variants-Staging` on the same simulator.

On Android, open `android/` in Android Studio. Under **Build Variants**, select `productionDebug` for the app module and run it. Repeat with `stagingDebug` on the same emulator. For a debug build, start Metro from the app directory with `npx expo start`.

Both apps can stay installed. Open each to check its identifier:

| Variant | Application ID |
| --- | --- |
| Production | `com.example.variants` |
| Staging | `com.example.variants.staging` |

Change the IDs in [app.config.js](./app.config.js) for your own app. Run prebuild again after changing the config. Switching between existing variants only requires selecting a scheme or build variant. See the [plugin documentation](https://github.com/chrispader/expo-native-variants#readme) for custom icons, names, and update channels.
