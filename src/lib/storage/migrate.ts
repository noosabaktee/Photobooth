import type { Frame } from "../schema";
import type { FrameStorage } from "./backend";
import { FrameRepository } from "./repository";
import { SETTINGS_FILENAME, SettingsRepository } from "./settings";

export async function copyFrameCollection(
  source: FrameStorage,
  target: FrameStorage,
) {
  const frames = await new FrameRepository(source).list(true);
  if (!frames.length)
    throw new Error("Folder Drive lama tidak berisi bingkai yang valid.");
  const settings = await new SettingsRepository(source).get();
  if (
    settings.activeFrameId &&
    !frames.some((frame) => frame.id === settings.activeFrameId)
  )
    throw new Error("Bingkai aktif tidak ditemukan pada koleksi lama.");

  const assets = new Map<string, string>();
  async function copyAsset<
    T extends Frame["overlay"] | NonNullable<Frame["thumbnail"]>,
  >(asset: T): Promise<T> {
    const key = `${asset.mimeType}:${asset.fileId}`;
    let fileId = assets.get(key);
    if (!fileId) {
      fileId = await target.create(
        "frames",
        "",
        asset.mimeType,
        await source.read(asset.fileId),
      );
      assets.set(key, fileId);
    }
    return { ...asset, fileId };
  }

  async function copyAssets(entry: Pick<Frame, "overlay" | "thumbnail">) {
    return {
      overlay: await copyAsset(entry.overlay),
      thumbnail: entry.thumbnail ? await copyAsset(entry.thumbnail) : null,
    };
  }

  for (const frame of frames) {
    const assetHistory = [];
    for (const previous of frame.assetHistory)
      assetHistory.push(await copyAssets(previous));
    const local = { ...frame, ...(await copyAssets(frame)), assetHistory };
    await target.create(
      "frames",
      `${frame.id}.json`,
      "application/json",
      Buffer.from(JSON.stringify(local)),
    );
  }
  await target.create(
    "frames",
    SETTINGS_FILENAME,
    "application/json",
    Buffer.from(JSON.stringify(settings)),
  );
  return frames.length;
}
