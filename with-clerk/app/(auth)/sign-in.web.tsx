import { SignIn } from '@clerk/expo/web'
import { StyleSheet, View } from 'react-native'

export default function SignInScreen() {
  return (
    <View style={styles.container}>
      <SignIn withSignUp />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f7',
  },
})
