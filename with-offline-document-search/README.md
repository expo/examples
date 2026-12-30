# Offline document search

This example targets Android, iOS, and web.

Search three sections of a shop handbook on the device. The result shows the matching passage and its source section. The app bundles the text with its JavaScript.

## How to use

```sh
npx create-expo --example with-offline-document-search
cd with-offline-document-search
npx expo start
```

Search for `refund`, then `delivery`. Try `volcano` to see what happens when the search does not find a match.

To check the offline path, launch an installed build in airplane mode. The sample does not fetch documents. Expo Go may still need its development server to load the JavaScript bundle.
