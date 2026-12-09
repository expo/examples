# MoveKit Looping Video Example

<p>
  <!-- iOS -->
  <img alt="Supports Expo iOS" longdesc="Supports Expo iOS" src="https://img.shields.io/badge/iOS-4630EB.svg?style=flat-square&logo=APPLE&labelColor=999999&logoColor=fff" />
  <!-- Android -->
  <img alt="Supports Expo Android" longdesc="Supports Expo Android" src="https://img.shields.io/badge/Android-4630EB.svg?style=flat-square&logo=ANDROID&labelColor=A4C639&logoColor=fff" />
  <!-- Web -->
  <img alt="Supports Expo Web" longdesc="Supports Expo Web" src="https://img.shields.io/badge/web-4630EB.svg?style=flat-square&logo=GOOGLE-CHROME&labelColor=4285F4&logoColor=fff" />
</p>

Fitness apps often need short, muted, seamless looping exercise videos that replay instantly without re-downloading on every set. This example demonstrates how to combine `expo-video`, `expo-file-system` local disk caching, and keyless public CC BY 4.0 exercise metadata from [MoveKit](https://movekit.com) (hundreds of looping H.264 MP4 previews from the live catalog at `movekit.com/catalog.json`, zero API key required).

## Launch your own

[![Launch with Expo](https://github.com/expo/examples/blob/master/.gh-assets/launch.svg?raw=true)](https://launch.expo.dev/?github=https://github.com/expo/examples/tree/master/with-movekit-video)

## How to use

```sh
npx create-expo --example with-movekit-video
```

Or run locally from this folder:

- Install packages with `npm install` or `yarn`.
- Run `npx expo start` to start the bundler.
- Open the project on iOS, Android, or Web.
- Select any exercise from the filtered list. On iOS and Android, each looping MP4 clip is downloaded once into `Paths.cache` via `expo-file-system` and served from local storage on subsequent plays. On Web, it streams directly through `expo-video`.

### File Structure

```
with-movekit-video
├── src
│   └── videoCache.ts  # Local cache helper using expo-file-system Paths.cache
├── App.tsx            # Keyless catalog loader, muscle filter, and looping expo-video player
├── package.json
└── tsconfig.json
```

## Notes

- [Expo Video documentation](https://docs.expo.dev/versions/latest/sdk/video/)
- [Expo FileSystem documentation](https://docs.expo.dev/versions/latest/sdk/filesystem/)
- [MoveKit public catalog and SDK](https://movekit.com/docs) (public preview MP4s are watermarked for development and staging)
