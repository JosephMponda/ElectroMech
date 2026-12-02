import { statSync } from "node:fs";

// Human-readable size of a file in /public, calculated at build time.
export function publicFileSize(publicPath) {
  try {
    const bytes = statSync(new URL("../public" + publicPath, import.meta.url)).size;
    return bytes >= 1024 * 1024
      ? (bytes / (1024 * 1024)).toFixed(1) + " MB"
      : Math.round(bytes / 1024) + " KB";
  } catch {
    return "";
  }
}
