import { ClerkProvider } from '@clerk/expo'
import { useAuthViewState } from '@clerk/expo/native-components'
import { tokenCache } from '@clerk/expo/token-cache'
import { Stack } from 'expo-router'

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}

const NavigationLayout = () => {
  // Keep the sign-in screen mounted until <AuthView /> finishes authentication
  // and the optional biometric enrollment prompt.
  const { isLoaded, isAuthFlowComplete } = useAuthViewState()

  if (!isLoaded) {
    return null
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isAuthFlowComplete}>
        <Stack.Screen name="(auth)/sign-in" />
      </Stack.Protected>
      <Stack.Protected guard={isAuthFlowComplete}>
        <Stack.Screen name="(home)/index" />
      </Stack.Protected>
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache} signInUrl="/sign-in">
      <NavigationLayout />
    </ClerkProvider>
  )
}
