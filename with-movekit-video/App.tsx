import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";
import { fetchCatalog, type CatalogExercise } from "movekit";

import {
  clearExerciseVideoCache,
  resolveCachedVideoUri,
  type CachedVideoResult,
} from "./src/videoCache";

const FEATURED_MUSCLES = [
  "All",
  "Chest",
  "Back",
  "Shoulders",
  "Quadriceps",
  "Hamstrings",
  "Core",
] as const;

function LoopingExercisePlayer({
  exercise,
  playbackUri,
}: {
  exercise: CatalogExercise;
  playbackUri: string;
}) {
  const player = useVideoPlayer(playbackUri, (instance) => {
    instance.loop = true;
    instance.muted = true;
    instance.play();
  });

  useEffect(() => {
    let active = true;
    player
      .replaceAsync(playbackUri)
      .then(() => {
        if (active) {
          player.loop = true;
          player.muted = true;
          player.play();
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [player, playbackUri]);

  return (
    <View style={styles.playerCard}>
      <VideoView
        player={player}
        style={styles.video}
        contentFit="contain"
        nativeControls={false}
        playsInline
      />
      <Text style={styles.exerciseTitle}>{exercise.name}</Text>
      <Text style={styles.exerciseMeta}>
        {exercise.primaryMuscles.join(", ")} | {exercise.equipment.join(", ") || "Bodyweight"} |{" "}
        {exercise.durationSeconds.toFixed(1)}s loop
      </Text>
    </View>
  );
}

export default function App() {
  const [exercises, setExercises] = useState<CatalogExercise[]>([]);
  const [selectedMuscle, setSelectedMuscle] = useState<string>("All");
  const [selectedExercise, setSelectedExercise] = useState<CatalogExercise | null>(null);
  const [cacheState, setCacheState] = useState<CachedVideoResult | null>(null);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [loadingVideo, setLoadingVideo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchCatalog()
      .then((catalog) => {
        if (!mounted) return;
        setExercises(catalog.exercises);
        setSelectedExercise(catalog.exercises[0] ?? null);
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : "Failed to load exercise catalog.");
      })
      .finally(() => {
        if (mounted) setLoadingCatalog(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredExercises = useMemo(() => {
    const base =
      selectedMuscle === "All"
        ? exercises
        : exercises.filter((ex) => ex.primaryMuscles.includes(selectedMuscle));
    return base.slice(0, 24);
  }, [exercises, selectedMuscle]);

  useEffect(() => {
    if (!selectedExercise) return;
    let cancelled = false;
    setLoadingVideo(true);
    setStatusMessage(null);

    resolveCachedVideoUri(selectedExercise.slug, selectedExercise.preview)
      .then((result) => {
        if (!cancelled) {
          setCacheState(result);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCacheState({
            uri: selectedExercise.preview,
            source: "stream",
            bytes: null,
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingVideo(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedExercise]);

  const handleClearCache = () => {
    const removed = clearExerciseVideoCache();
    setStatusMessage(
      removed > 0
        ? `Cleared ${removed} cached video${removed === 1 ? "" : "s"}.`
        : "Cache is already empty."
    );
  };

  if (loadingCatalog) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text style={styles.subtle}>Loading public MoveKit exercise catalog...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Looping Exercise Video</Text>
          <Text style={styles.subtle}>
            {exercises.length} exercises | keyless CC BY 4.0 catalog
          </Text>
        </View>
        <Pressable onPress={handleClearCache} style={styles.clearButton}>
          <Text style={styles.clearButtonText}>Clear Cache</Text>
        </Pressable>
      </View>

      {selectedExercise && cacheState ? (
        <View>
          <LoopingExercisePlayer
            exercise={selectedExercise}
            playbackUri={cacheState.uri}
          />
          <View style={styles.statusRow}>
            <Text style={styles.badge}>
              {loadingVideo
                ? "Caching clip..."
                : cacheState.source === "disk-cache"
                  ? "Played from local cache"
                  : cacheState.source === "downloaded"
                    ? "Downloaded to local cache"
                    : "Streaming preview"}
            </Text>
            {cacheState.bytes ? (
              <Text style={styles.subtle}>
                {(cacheState.bytes / 1024).toFixed(0)} KB
              </Text>
            ) : null}
          </View>
          {statusMessage ? (
            <Text style={styles.statusNote}>{statusMessage}</Text>
          ) : null}
        </View>
      ) : null}

      <View style={styles.filterRow}>
        {FEATURED_MUSCLES.map((muscle) => {
          const active = muscle === selectedMuscle;
          return (
            <Pressable
              key={muscle}
              onPress={() => setSelectedMuscle(muscle)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {muscle}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const isSelected = selectedExercise?.id === item.id;
          return (
            <Pressable
              onPress={() => setSelectedExercise(item)}
              style={[styles.row, isSelected && styles.rowSelected]}
            >
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowMeta}>
                {item.primaryMuscles.join(", ")} | {item.equipment.join(", ") || "Bodyweight"}
              </Text>
            </Pressable>
          );
        }}
      />

      <Text style={styles.footerNote}>
        Public preview MP4s are watermarked for development and staging.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#f8fafc",
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtle: {
    fontSize: 13,
    color: "#475569",
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0f172a",
  },
  playerCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  video: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: 8,
    backgroundColor: "#0f172a",
  },
  exerciseTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 10,
  },
  exerciseMeta: {
    fontSize: 13,
    color: "#475569",
    marginTop: 2,
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  badge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1d4ed8",
  },
  statusNote: {
    fontSize: 12,
    color: "#334155",
    marginTop: 4,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginVertical: 12,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#e2e8f0",
  },
  chipActive: {
    backgroundColor: "#0f172a",
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  chipTextActive: {
    color: "#ffffff",
  },
  listContent: {
    gap: 8,
    paddingBottom: 16,
  },
  row: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  rowSelected: {
    borderColor: "#2563eb",
    backgroundColor: "#eff6ff",
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
  },
  rowMeta: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
  errorText: {
    color: "#b91c1c",
    fontSize: 15,
    textAlign: "center",
  },
  footerNote: {
    fontSize: 11,
    color: "#64748b",
    textAlign: "center",
    paddingVertical: 8,
  },
});
