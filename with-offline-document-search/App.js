import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { findSection, handbook } from "./handbook";

export default function App() {
  const [question, setQuestion] = useState("");
  const [searched, setSearched] = useState(false);
  const [match, setMatch] = useState(null);

  function search() {
    setMatch(findSection(question));
    setSearched(true);
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>Search the shop handbook</Text>
      <Text>Try “refund” or “delivery”.</Text>
      <TextInput
        accessibilityLabel="Search phrase"
        autoCapitalize="none"
        onChangeText={setQuestion}
        onSubmitEditing={search}
        placeholder="Search phrase"
        returnKeyType="search"
        style={styles.input}
        value={question}
      />
      <Button disabled={!question.trim()} title="Search" onPress={search} />
      {searched && !match && <Text accessibilityLiveRegion="polite">No matching section.</Text>}
      {searched && match && (
        <View style={styles.result} accessibilityLiveRegion="polite">
          <Text style={styles.heading}>{match.title}</Text>
          <Text>{match.text}</Text>
          <Text>Source section {match.id} of {handbook.length}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16, padding: 24, paddingTop: 72 },
  heading: { fontSize: 20, fontWeight: "600" },
  input: { borderColor: "#646464", borderRadius: 6, borderWidth: 1, minHeight: 44, padding: 8 },
  result: { backgroundColor: "#f0f0f0", borderRadius: 6, gap: 8, padding: 16 },
  title: { fontSize: 24, fontWeight: "700" },
});
