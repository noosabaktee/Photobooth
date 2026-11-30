import { randomUUID } from "node:crypto";
import {
  link,
  lstat,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { fail } from "../errors";
import type { Folder, FrameStorage } from "./backend";
import { seedStarterFrames } from "./mock";
import { SETTINGS_FILENAME } from "./settings";

const uuid = "[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}";
const frameMetadata = new RegExp(`^${uuid}\\.json$`);
const fileId = new RegExp(`^${uuid}\\.(?:json|png|webp)$`);

export function boothDataDirectory() {
  const directory = path.resolve(
    /* turbopackIgnore: true */ process.env.PHOTOBOOTH_DATA_DIR ||
      ".photobooth-data",
  );
  const publicPath = path.relative(path.resolve("public"), directory);
  if (
    !publicPath ||
    (!path.isAbsolute(publicPath) && !/^\.\.(?:[\\/]|$)/.test(publicPath))
  )
    throw new Error("PHOTOBOOTH_DATA_DIR harus berada di luar public/.");
  return directory;
}

function isMissing(error: unknown) {
  return (error as NodeJS.ErrnoException).code === "ENOENT";
}

export class LocalFrameStorage implements FrameStorage {
  constructor(private readonly directory: string) {}

  private location(id: string) {
    if (!fileId.test(id) && id !== SETTINGS_FILENAME)
      fail(404, "NOT_FOUND", "Aset frame tidak ditemukan.");
    return path.join(this.directory, id);
  }

  private checkFolder(folder: Folder) {
    if (folder !== "frames") throw new Error("Disk booth khusus untuk frame.");
  }

  async list(folder: Folder) {
    this.checkFolder(folder);
    const entries = await readdir(this.directory, { withFileTypes: true });
    const files = entries.filter(
      (entry) =>
        entry.isFile() &&
        (frameMetadata.test(entry.name) || entry.name === SETTINGS_FILENAME),
    );
    if (files.length > 500)
      fail(
        503,
        "COLLECTION_LIMIT",
        "Koleksi frame melebihi batas 500. Hubungi operator.",
      );
    return files
      .map(({ name }) => name)
      .sort()
      .map((name) => ({ id: name, name, mimeType: "application/json" }));
  }

  async read(id: string) {
    try {
      return await readFile(this.location(id));
    } catch (error) {
      if (isMissing(error))
        fail(404, "NOT_FOUND", "Aset frame tidak ditemukan.");
      throw error;
    }
  }

  async create(folder: Folder, name: string, mimeType: string, bytes: Buffer) {
    this.checkFolder(folder);
    if (
      mimeType === "application/json" &&
      (frameMetadata.test(name) || name === SETTINGS_FILENAME)
    ) {
      await this.write(name, bytes, false);
      return name;
    }
    const extension =
      mimeType === "image/png"
        ? "png"
        : mimeType === "image/webp"
          ? "webp"
          : null;
    if (!extension) throw new Error("Jenis aset frame lokal tidak didukung.");
    const id = `${randomUUID()}.${extension}`;
    await this.write(id, bytes, false);
    return id;
  }

  async update(id: string, bytes: Buffer) {
    await this.write(id, bytes, true);
  }

  async remove(id: string) {
    await rm(this.location(id), { force: true });
  }

  private async write(id: string, bytes: Buffer, replace: boolean) {
    const target = this.location(id);
    const temporary = path.join(this.directory, `.${randomUUID()}.tmp`);
    try {
      await writeFile(temporary, bytes, { flag: "wx", mode: 0o600 });
      if (replace) await rename(temporary, target);
      else await link(temporary, target);
    } finally {
      await rm(temporary, { force: true });
    }
  }
}

async function exists(directory: string) {
  try {
    const info = await lstat(directory);
    if (!info.isDirectory())
      throw new Error("Lokasi frame lokal harus berupa direktori.");
    return true;
  } catch (error) {
    if (isMissing(error)) return false;
    throw error;
  }
}

// Publish a complete collection in one same-volume rename. Service startup,
// failed imports and concurrent first requests cannot expose partial frames.
export async function initializeLocalFrames(
  root: string,
  initialize: (store: LocalFrameStorage) => Promise<unknown>,
  reuseExisting: boolean,
) {
  const target = path.join(root, "frames");
  if (await exists(target)) {
    if (reuseExisting) return new LocalFrameStorage(target);
    throw new Error(
      "Folder frame lokal sudah ada. Pilih PHOTOBOOTH_DATA_DIR baru untuk impor.",
    );
  }
  await mkdir(root, { recursive: true, mode: 0o700 });
  const staging = await mkdtemp(path.join(root, ".frames-"));
  try {
    await initialize(new LocalFrameStorage(staging));
    try {
      await rename(staging, target);
    } catch (error) {
      if (!reuseExisting || !(await exists(target))) throw error;
    }
    return new LocalFrameStorage(target);
  } finally {
    if (
      path.dirname(path.resolve(staging)) === path.resolve(root) &&
      path.basename(staging).startsWith(".frames-")
    )
      await rm(staging, { recursive: true, force: true });
  }
}

const pending = new Map<string, Promise<LocalFrameStorage>>();

export async function localFrames() {
  const root = boothDataDirectory();
  const existing = pending.get(root);
  if (existing) return existing;
  const initialization = initializeLocalFrames(root, seedStarterFrames, true);
  pending.set(root, initialization);
  try {
    return await initialization;
  } finally {
    pending.delete(root);
  }
}
