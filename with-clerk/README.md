# Clerk Example

<p>
  <!-- iOS -->
  <img alt="Supports Expo iOS" longdesc="Supports Expo iOS" src="https://img.shields.io/badge/iOS-4630EB.svg?style=flat-square&logo=APPLE&labelColor=999999&logoColor=fff" />
  <!-- Android -->
  <img alt="Supports Expo Android" longdesc="Supports Expo Android" src="https://img.shields.io/badge/Android-4630EB.svg?style=flat-square&logo=ANDROID&labelColor=A4C639&logoColor=fff" />
  <!-- Web -->
  <img alt="Supports Expo Web" longdesc="Supports Expo Web" src="https://img.shields.io/badge/web-4630EB.svg?style=flat-square&logo=GOOGLE-CHROME&labelColor=4285F4&logoColor=fff" />
</p>

Use [Expo Router](https://docs.expo.dev/router/introduction/) with [Clerk](https://clerk.com/docs/expo/getting-started/quickstart). On iOS and Android, the example uses [Clerk's native components](https://clerk.com/docs/expo/reference/native-components/overview): `<AuthView />` for sign-in and sign-up, and `<UserButton />` for the user profile and sign-out. On web, it uses `<SignIn />` and `<UserButton />` from `@clerk/expo/web`. An [API route](https://docs.expo.dev/router/reference/api-routes/) is protected by [server middleware](https://docs.expo.dev/router/reference/middleware/) that verifies the Clerk session token.

## Launch your own

[![Launch with Expo](https://github.com/expo/examples/blob/master/.gh-assets/launch.svg?raw=true)](https://launch.expo.dev/?github=https://github.com/expo/examples/tree/master/with-clerk)

## 🚀 How to use

Bootstrap the project:

```sh
npx create-expo-app -e with-clerk
```

Then add your [Clerk keys](https://clerk.com/docs/guides/development/clerk-environment-variables#clerk-publishable-and-secret-keys) to `.env`:

```sh
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...
```

Clerk's native components need a [development build](https://docs.expo.dev/develop/development-builds/introduction/). They do not run in Expo Go. Build and start the app with:

```sh
npx expo run:ios
npx expo run:android
```

For web, run `npx expo start --web`.

### Sign in with Apple

The `@clerk/expo` config plugin adds the Sign in with Apple entitlement to the iOS app. Apps with this entitlement must be code signed, even for the iOS Simulator, so `npx expo run:ios` needs an Apple Developer account. If you don't use Sign in with Apple, turn off the entitlement in `app.json`:

```diff
     "plugins": [
       "expo-router",
       "expo-secure-store",
       "expo-splash-screen",
       "expo-status-bar",
-      "@clerk/expo",
+      ["@clerk/expo", { "appleSignIn": false }],
       "@clerk/expo-native-components"
     ]
```

Deploy on all platforms with Expo Application Services (EAS).

- Deploy the website: `npx eas-cli deploy` — [Learn more](https://docs.expo.dev/eas/hosting/get-started/)
- Deploy on iOS and Android using: `npx eas-cli build` — [Learn more](https://expo.dev/eas)

## 📝 Notes

- Social sign-in in `<AuthView />` needs native app credentials in the Clerk Dashboard. See [Sign in with Google](https://clerk.com/docs/guides/configure/auth-strategies/sign-in-with-google) and [Sign in with Apple](https://clerk.com/docs/guides/configure/auth-strategies/sign-in-with-apple).
- To change the colors and design of the native components, see [Theming](https://clerk.com/docs/expo/reference/native-components/theming).
- When you upgrade `@clerk/expo` or `@clerk/expo-native-components`, upgrade both packages and rebuild the app. If you ship updates with EAS Update, give the new build a new [runtime version](https://docs.expo.dev/eas-update/runtime-versions/).
