import { applicationId, applicationName } from 'expo-application';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>{applicationName}</Text>
      <Text selectable>{applicationId}</Text>
    </View>
  );
}
