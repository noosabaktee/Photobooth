import "./env";
import { GoogleDriveBackend } from "../src/lib/storage/google-drive";
import {
  boothDataDirectory,
  initializeLocalFrames,
} from "../src/lib/storage/local";
import { copyFrameCollection } from "../src/lib/storage/migrate";

try {
  let count = 0;
  await initializeLocalFrames(
    boothDataDirectory(),
    async (target) => {
      count = await copyFrameCollection(new GoogleDriveBackend(), target);
    },
    false,
  );
  console.log(`${count} bingkai dan pengaturan siap digunakan di disk server.`);
} catch (error) {
  // Google errors can include request headers. Only report application errors
  // verbatim, never the Google error object or its config.
  const response = (
    error as { response?: { status?: number; data?: { error?: unknown } } }
  ).response;
  const detail =
    response?.data?.error === "invalid_grant"
      ? "Token OAuth ditolak (invalid_grant). Perbarui token lalu ulangi impor."
      : response
        ? `Drive menolak pembacaan (${response.status ?? "tanpa status"}). Periksa OAuth dan folder frame lama.`
        : (error as Error).message;
  console.error(`Impor gagal. ${detail}`);
  process.exitCode = 1;
}
