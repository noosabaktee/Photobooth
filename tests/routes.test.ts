import { afterAll, beforeAll, beforeEach, it, expect, vi } from "vitest";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import argon2 from "argon2";
import sharp from "sharp";
import { encodeBoomerang } from "@/lib/video-server";
import { POST as boomerang } from "@/app/api/boomerang/route";
let movie: Buffer;
const { jar } = vi.hoisted(() => ({ jar: new Map<string, string>() }));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (key: string) => (jar.has(key) ? { value: jar.get(key) } : undefined),
  }),
}));
import { POST as login } from "@/app/api/admin/login/route";
import { POST as logout } from "@/app/api/admin/logout/route";
import { GET as session } from "@/app/api/admin/session/route";
import { POST as create, GET as adminList } from "@/app/api/admin/frames/route";
import {
  PATCH,
  DELETE,
  GET as adminDetail,
} from "@/app/api/admin/frames/[id]/route";
import { GET as publicDetail } from "@/app/api/frames/[id]/route";
import { GET as publicAsset } from "@/app/api/frames/[id]/asset/[kind]/route";
import { POST as photo } from "@/app/api/photos/route";
import { SESSION_COOKIE, signSession } from "@/lib/auth";
import {
  GET as adminSettings,
  PUT as updateSettings,
} from "@/app/api/admin/settings/route";
import { GET as publicSettings } from "@/app/api/settings/route";
import { repository, frameStorage } from "@/lib/storage";
import { SettingsRepository } from "@/lib/storage/settings";
import { initializeLocalFrames, LocalFrameStorage } from "@/lib/storage/local";
import { copyFrameCollection } from "@/lib/storage/migrate";
import { MockBackend } from "@/lib/storage/mock";
import { FrameRepository } from "@/lib/storage/repository";
import { POST as adminPreview } from "@/app/api/admin/preview/route";
import seeds from "../examples/starter-frames/starter-frames.json";

let dataRoot: string;
const previousRoot = process.env.PHOTOBOOTH_DATA_DIR;
afterAll(async () => {
  if (previousRoot === undefined) delete process.env.PHOTOBOOTH_DATA_DIR;
  else process.env.PHOTOBOOTH_DATA_DIR = previousRoot;
  if (
    dataRoot &&
    path.dirname(path.resolve(dataRoot)) === path.resolve(tmpdir()) &&
    path.basename(dataRoot).startsWith("photobooth-routes-")
  )
    await rm(dataRoot, { recursive: true, force: true });
});

it("unsaved result previews require admin/origin and validate image dimensions", async () => {
  expect((await adminPreview(json("/", {}))).status).toBe(401);
  jar.set(SESSION_COOKIE, await signSession());
  expect((await adminPreview(json("/", {}, "https://evil.test"))).status).toBe(
    403,
  );
  const form = new FormData();
  form.set("metadata", JSON.stringify({ ...seeds.frames[1], tags: [] }));
  form.set(
    "overlay",
    new Blob(
      [
        new Uint8Array(
          await readFile("examples/starter-frames/vintage-film-3.png"),
        ),
      ],
      { type: "image/png" },
    ),
    "overlay.png",
  );
  const response = await adminPreview(
    new Request("http://localhost:3000/api/admin/preview", {
      method: "POST",
      headers: { Origin: "http://localhost:3000" },
      body: form,
    }),
  );
  expect(response.status).toBe(200);
  expect(response.headers.get("Cache-Control")).toBe("no-store");
  expect(
    await sharp(Buffer.from(await response.arrayBuffer())).metadata(),
  ).toMatchObject({ width: 1000, height: 3136 });
  form.set(
    "metadata",
    JSON.stringify({
      ...seeds.frames[1],
      dimensions: { width: 1100, height: 2486 },
      tags: [],
    }),
  );
  expect(
    (
      await adminPreview(
        new Request("http://localhost:3000/api/admin/preview", {
          method: "POST",
          headers: { Origin: "http://localhost:3000" },
          body: form,
        }),
      )
    ).status,
  ).toBe(400);
}, 30000);
beforeAll(async () => {
  dataRoot = await mkdtemp(path.join(tmpdir(), "photobooth-routes-"));
  process.env.PHOTOBOOTH_DATA_DIR = dataRoot;
  process.env.STORAGE_MODE = "mock";
  process.env.ADMIN_SESSION_SECRET =
    "route-test-secret-only-12345678901234567890123456789";
  process.env.ADMIN_PASSWORD_HASH = await argon2.hash("six123");
  process.env.NEXT_PUBLIC_APP_URL = "http://localhost:3000";
  const frames = await Promise.all(
    ["#d02030", "#20b050", "#3040df"].map((background) =>
      sharp({ create: { width: 1440, height: 1080, channels: 3, background } })
        .jpeg()
        .toBuffer(),
    ),
  );
  movie = await encodeBoomerang(frames);
}, 60000);
beforeEach(() => jar.clear());

it("Drive result mode loads booth settings and the actual published PNG without OAuth", async () => {
  vi.stubEnv("STORAGE_MODE", "google-drive");
  vi.stubEnv("GOOGLE_CLIENT_ID", undefined);
  vi.stubEnv("GOOGLE_CLIENT_SECRET", undefined);
  try {
    const settings = await publicSettings();
    expect(settings.status).toBe(200);
    const { frame } = await settings.json();
    const response = await publicAsset(
      new Request(`http://localhost:3000${frame.overlayUrl}`),
      {
        params: Promise.resolve({ id: frame.id, kind: "overlay" }),
      },
    );
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("image/png");
    expect(Buffer.from(await response.arrayBuffer())).toEqual(
      await readFile(`examples/starter-frames/${seeds.frames[0].overlayPath}`),
    );
  } finally {
    vi.unstubAllEnvs();
  }
}, 15000);
const json = (path: string, body: unknown, origin = "http://localhost:3000") =>
  new Request(`http://localhost:3000${path}`, {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

it("legacy import preserves the active frame and overlay bytes across repository instances", async () => {
  const source = await MockBackend.seeded();
  const [first, selected] = await new FrameRepository(source).list();
  await new SettingsRepository(source).save({
    expectedRevision: 0,
    scanSeconds: 42,
    activeFrameId: selected.id,
  });
  const root = path.join(dataRoot, "migration");
  const transfer = (target: LocalFrameStorage) =>
    copyFrameCollection(source, target);
  await initializeLocalFrames(root, transfer, false);
  await expect(initializeLocalFrames(root, transfer, false)).rejects.toThrow(
    "sudah ada",
  );
  const disk = new LocalFrameStorage(path.join(root, "frames"));
  expect(await new SettingsRepository(disk).get()).toMatchObject({
    scanSeconds: 42,
    activeFrameId: selected.id,
  });
  const localRepo = new FrameRepository(disk);
  expect(await localRepo.get(first.id)).toMatchObject({
    revision: first.revision,
  });
  expect(
    (await localRepo.asset(selected.id, "overlay", selected.overlay.version))
      .bytes,
  ).toEqual(await source.read(selected.overlay.fileId));
}, 15000);
it("settings writes require admin, allowed origin, valid bounds and current revision", async () => {
  expect((await adminSettings()).status).toBe(401);
  expect((await updateSettings(json("/", {}))).status).toBe(401);
  expect(await (await publicSettings()).json()).toMatchObject({
    scanSeconds: 15,
    frame: { name: expect.any(String) },
  });
  jar.set(SESSION_COOKIE, await signSession());
  expect(
    (await updateSettings(json("/", {}, "https://evil.test"))).status,
  ).toBe(403);
  expect(
    (await updateSettings(json("/", { scanSeconds: 301, expectedRevision: 0 })))
      .status,
  ).toBe(400);
  const saved = await updateSettings(
    json("/", { scanSeconds: 25, expectedRevision: 0 }),
  );
  expect(saved.status).toBe(200);
  expect(await saved.json()).toMatchObject({
    settings: { scanSeconds: 25, revision: 1 },
  });
  expect(await (await publicSettings()).json()).toMatchObject({
    scanSeconds: 25,
    frame: { name: expect.any(String) },
  });
  expect(
    (await updateSettings(json("/", { scanSeconds: 30, expectedRevision: 0 })))
      .status,
  ).toBe(409);
});
it("active template settings return only published public data and stop when the selected template is unpublished", async () => {
  const repo = await repository();
  const frame = (await repo.list())[1];
  const settings = new SettingsRepository(await frameStorage());
  jar.set(SESSION_COOKIE, await signSession());
  const current = await settings.get();
  const saved = await updateSettings(
    json("/", {
      scanSeconds: 15,
      expectedRevision: current.revision,
      activeFrameId: frame.id,
    }),
  );
  expect(saved.status).toBe(200);
  const response = await publicSettings();
  const body = await response.json();
  expect(response.headers.get("Cache-Control")).toBe("no-store");
  expect(body.frame).toMatchObject({ id: frame.id, name: frame.name });
  expect(body.frame).not.toHaveProperty("overlay");
  expect(body.frame).not.toHaveProperty("status");
  const draft = await repo.status(frame.id, "draft", frame.revision);
  expect((await publicSettings()).status).toBe(503);
  const revision = (await settings.get()).revision;
  expect(
    (
      await updateSettings(
        json("/", {
          scanSeconds: 15,
          expectedRevision: revision,
          activeFrameId: frame.id,
        }),
      )
    ).status,
  ).toBe(404);
  expect(
    (
      await updateSettings(
        json("/", {
          scanSeconds: 15,
          expectedRevision: revision,
          activeFrameId: "bad-id",
        }),
      )
    ).status,
  ).toBe(400);
  await repo.status(frame.id, "published", draft.revision);
  await settings.save({
    expectedRevision: revision,
    scanSeconds: 15,
    activeFrameId: null,
  });
});
it("protects every admin read/mutation and never returns drafts publicly", async () => {
  const context = {
    params: Promise.resolve({ id: "00000000-0000-4000-8000-000000000001" }),
  };
  expect((await adminList()).status).toBe(401);
  expect(
    (await adminDetail(new Request("http://localhost"), context)).status,
  ).toBe(401);
  expect((await PATCH(json("/", {}), context)).status).toBe(401);
  expect((await DELETE(json("/", {}), context)).status).toBe(401);
  expect((await create(json("/", {}))).status).toBe(401);
  jar.set(SESSION_COOKIE, await signSession());
  expect((await create(json("/", {}, "https://evil.test"))).status).toBe(403);
  const form = new FormData();
  form.set(
    "metadata",
    JSON.stringify({
      name: "Private draft",
      category: "pastel",
      tags: [],
      dimensions: { width: 1200, height: 2826 },
      slots: [],
    }),
  );
  form.set(
    "overlay",
    new Blob(
      [
        new Uint8Array(
          await readFile("examples/starter-frames/pink-gingham-3.png"),
        ),
      ],
      { type: "image/png" },
    ),
    "frame.png",
  );
  const saved = await create(
    new Request("http://localhost:3000/api/admin/frames", {
      method: "POST",
      headers: { Origin: "http://localhost:3000" },
      body: form,
    }),
  );
  expect(saved.status).toBe(201);
  const { frame } = await saved.json();
  expect(
    (
      await publicDetail(new Request("http://localhost"), {
        params: Promise.resolve({ id: frame.id }),
      })
    ).status,
  ).toBe(404);
});
it("login uses HttpOnly signed cookie; logout expires it; old stolen tokens remain valid until expiry by design", async () => {
  expect((await session()).status).toBe(200);
  expect(await (await session()).json()).toEqual({ authenticated: false });
  expect((await login(json("/", { password: "wrong" }))).status).toBe(401);
  const response = await login(json("/", { password: "six123" }));
  expect(response.status).toBe(200);
  const cookie = response.headers.get("set-cookie")!;
  expect(cookie).toMatch(/HttpOnly/i);
  expect(cookie).toMatch(/SameSite=strict/i);
  expect(await response.json()).toEqual({ ok: true });
  jar.set(SESSION_COOKIE, cookie.split(";")[0].split("=")[1]);
  expect(await (await session()).json()).toEqual({ authenticated: true });
  const out = await logout(json("/", {}));
  expect(out.headers.get("set-cookie")).toMatch(/Max-Age=0/);
  jar.clear();
  expect((await adminList()).status).toBe(401);
});
it("photo endpoint requires origin, consent, real MIME and one final image", async () => {
  const form = () => {
    const f = new FormData();
    f.set(
      "photo",
      new Blob([new Uint8Array([1, 2, 3])], { type: "image/png" }),
      "x.png",
    );
    return f;
  };
  expect(
    (
      await photo(
        new Request("http://localhost:3000/api/photos", {
          method: "POST",
          body: form(),
        }),
      )
    ).status,
  ).toBe(403);
  const missing = await photo(
    new Request("http://localhost:3000/api/photos", {
      method: "POST",
      headers: { Origin: "http://localhost:3000" },
      body: form(),
    }),
  );
  expect(missing.status).toBe(400);
  const valid = form();
  valid.set("consent", "true");
  valid.set(
    "video",
    new Blob([new Uint8Array(movie)], { type: "video/mp4" }),
    "boomerang.mp4",
  );
  valid.set(
    "photo",
    new Blob(
      [
        new Uint8Array(
          await readFile("examples/starter-frames/pink-gingham-3.png"),
        ),
      ],
      { type: "image/png" },
    ),
    "final.png",
  );
  for (const printLayout of [
    "{",
    JSON.stringify({
      dimensions: { width: 1200, height: 2826 },
      photoBottom: 3000,
    }),
    JSON.stringify({
      dimensions: { width: 1000, height: 2826 },
      photoBottom: 2508,
    }),
  ]) {
    valid.set("printLayout", printLayout);
    const rejected = await photo(
      new Request("http://localhost:3000/api/photos", {
        method: "POST",
        headers: { Origin: "http://localhost:3000" },
        body: valid,
      }),
    );
    expect(rejected.status).toBe(400);
  }
  valid.set(
    "printLayout",
    JSON.stringify({
      dimensions: { width: 1200, height: 2826 },
      photoBottom: 2508,
    }),
  );
  const response = await photo(
    new Request("http://localhost:3000/api/photos", {
      method: "POST",
      headers: { Origin: "http://localhost:3000" },
      body: valid,
    }),
  );
  expect(response.status).toBe(201);
  expect(await response.json()).toMatchObject({ mode: "mock" });
  // Signature/type checks are real in mock mode too.
  valid.set(
    "video",
    new Blob([new Uint8Array([1, 2, 3])], { type: "video/mp4" }),
    "bad.mp4",
  );
  const invalid = await photo(
    new Request("http://localhost:3000/api/photos", {
      method: "POST",
      headers: { Origin: "http://localhost:3000" },
      body: valid,
    }),
  );
  expect(invalid.status).toBe(415);
}, 60000);

it("boomerang endpoint enforces origin, processing consent and bounded JPEG input", async () => {
  const request = (form: FormData, origin = "http://localhost:3000") =>
    new Request("http://localhost:3000/api/boomerang", {
      method: "POST",
      headers: { Origin: origin },
      body: form,
    });
  expect(
    (await boomerang(request(new FormData(), "https://evil.test"))).status,
  ).toBe(403);
  expect((await boomerang(request(new FormData()))).status).toBe(400);
  const empty = new FormData();
  empty.set("processingConsent", "true");
  expect((await boomerang(request(empty))).status).toBe(400);
  empty.set(
    "frames",
    new Blob(["pretend-jpeg"], { type: "image/jpeg" }),
    "bad.jpg",
  );
  expect((await boomerang(request(empty))).status).toBe(415);
});
