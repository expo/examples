import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";

const instructions = {
  setup: "Follow the worker setup in README.md, then check again.",
  checking: "Checking November…",
  saving: "Saving the request…",
  empty: "Save a request to start the export.",
  pending: "Saved. Close the tab, run node finish-november.mjs in the project, then reopen this page.",
  disabled: "Start the local web server as described in README.md.",
  unknown: "Check again in the same project before doing anything else.",
};

async function request(save) {
  try {
    const options = save ? { method: "POST", headers: { "x-save-export": "november" } } : {};
    const response = await fetch("/report", options);
    return await response.json();
  } catch {
    return { status: "unknown" };
  }
}

export default function November() {
  const [state, setState] = useState({ status: "checking" });
  useEffect(() => {
    let mounted = true;
    request(false).then(value => { if (mounted) setState(value); });
    return () => { mounted = false; };
  }, []);

  async function refresh(save) {
    setState({ status: save ? "saving" : "checking" });
    setState(await request(save));
  }

  const busy = ["checking", "saving"].includes(state.status);
  return (
    <View style={{ padding: 30, gap: 14 }}>
      <Text accessibilityRole="header" style={{ fontSize: 22 }}>November 2026 export</Text>
      <Text accessibilityLiveRegion="polite">
        {state.status === "succeeded"
          ? `Ready to download. ${state.rows} rows.`
          : instructions[state.status] ?? instructions.unknown}
      </Text>
      {state.status === "succeeded" && process.env.EXPO_OS === "web" && (
        <a href="/report?download=csv" target="_blank" rel="noreferrer">Download November CSV</a>
      )}
      {state.status === "empty" && <Button title="Save request" onPress={() => refresh(true)} />}
      <Button title="Check saved request" disabled={busy} onPress={() => refresh(false)} />
    </View>
  );
}
