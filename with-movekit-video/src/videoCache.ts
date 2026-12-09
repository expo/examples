import { Platform } from "react-native";
import { Directory, File, Paths } from "expo-file-system";

const CACHE_SUBDIR = "movekit-videos";

export type CachedVideoResult = {
  uri: string;
  source: "disk-cache" | "downloaded" | "stream";
  bytes: number | null;
};

function sanitizeSlug(slug: string): string {
  return slug.replace(/[^a-zA-Z0-9_-]/g, "_");
}

function getCacheDirectory(): Directory {
  const dir = new Directory(Paths.cache, CACHE_SUBDIR);
  if (!dir.exists) {
    dir.create({ intermediates: true, idempotent: true });
  }
  return dir;
}

/**
 * Resolve a local cached MP4 URI on iOS/Android, downloading on first play.
 * Falls back to streaming the remote URL directly on Web.
 */
export async function resolveCachedVideoUri(
  slug: string,
  remoteUrl: string
): Promise<CachedVideoResult> {
  if (Platform.OS === "web") {
    return { uri: remoteUrl, source: "stream", bytes: null };
  }

  const cacheDir = getCacheDirectory();
  const targetFile = new File(cacheDir, `${sanitizeSlug(slug)}.mp4`);

  if (targetFile.exists && targetFile.size > 0) {
    return {
      uri: targetFile.uri,
      source: "disk-cache",
      bytes: targetFile.size,
    };
  }

  const downloaded = await File.downloadFileAsync(remoteUrl, targetFile, {
    idempotent: true,
  });

  return {
    uri: downloaded.uri,
    source: "downloaded",
    bytes: downloaded.size,
  };
}

/**
 * Remove all locally cached exercise videos on native platforms.
 */
export function clearExerciseVideoCache(): number {
  if (Platform.OS === "web") {
    return 0;
  }

  const dir = new Directory(Paths.cache, CACHE_SUBDIR);
  if (!dir.exists) {
    return 0;
  }

  const entries = dir.list();
  let removed = 0;
  for (const entry of entries) {
    if (entry.exists) {
      entry.delete();
      removed += 1;
    }
  }
  return removed;
}
