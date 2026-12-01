import test from "node:test";
import assert from "node:assert/strict";
import { validateMediaFile, mediaKind, formatBytes, filterMedia, localMediaSourceId, MAX_MEDIA_BYTES, CLOUD_PREVIEW_URL_TTL_SECONDS, CLOUD_PREVIEW_REFRESH_INTERVAL_MS, CLOUD_PREVIEW_REFRESH_RETRY_MS } from "../src/app/media-library-model.js";

const file = (name, type, size = 1200) => ({ name, type, size });

test("accepts image, video and audio files", () => {
  assert.equal(validateMediaFile(file("cover.png", "image/png")), true);
  assert.equal(validateMediaFile(file("clip.mp4", "video/mp4")), true);
  assert.equal(validateMediaFile(file("track.mp3", "audio/mpeg")), true);
});

test("rejects unsupported, empty and oversized files", () => {
  assert.throws(() => validateMediaFile(file("app.exe", "application/octet-stream")), /Format non pris en charge/);
  assert.throws(() => validateMediaFile(file("empty.mp3", "audio/mpeg", 0)), /vide/);
  assert.throws(() => validateMediaFile(file("large.mp4", "video/mp4", MAX_MEDIA_BYTES + 1)), /100 Mo/);
});

test("classifies media types", () => {
  assert.equal(mediaKind("image/webp"), "image");
  assert.equal(mediaKind("video/mp4"), "video");
  assert.equal(mediaKind("audio/mpeg"), "audio");
  assert.equal(mediaKind("application/pdf"), "other");
});

test("formats file sizes", () => {
  assert.equal(formatBytes(500), "500 o");
  assert.equal(formatBytes(2048), "2.0 Ko");
  assert.equal(formatBytes(1048576), "1.0 Mo");
});

test("filters by media kind and searches names and notes", () => {
  const assets = [
    { id: "1", name: "Cover.png", type: "image/png", notes: "miniature", createdAt: 1 },
    { id: "2", name: "Track.mp3", type: "audio/mpeg", notes: "intro", createdAt: 2 },
    { id: "3", name: "Film.mp4", type: "video/mp4", notes: "documentaire", createdAt: 3 }
  ];
  assert.deepEqual(filterMedia(assets, "audio").map((x) => x.id), ["2"]);
  assert.deepEqual(filterMedia(assets, "all", "documentaire").map((x) => x.id), ["3"]);
  assert.deepEqual(filterMedia(assets).map((x) => x.id), ["3", "2", "1"]);
});

test("uses a stable local source id for resumable media migration", () => {
  assert.equal(localMediaSourceId("legacy-asset-123"), "legacy-asset-123");
  assert.equal(localMediaSourceId("  legacy-asset-123  "), "legacy-asset-123");
  assert.throws(() => localMediaSourceId("  "), /Identifiant du média local manquant/);
});

test("refreshes cloud preview URLs before their signed URLs expire", () => {
  assert.equal(CLOUD_PREVIEW_URL_TTL_SECONDS, 60 * 60);
  assert.ok(CLOUD_PREVIEW_REFRESH_INTERVAL_MS > 0);
  assert.ok(CLOUD_PREVIEW_REFRESH_INTERVAL_MS < CLOUD_PREVIEW_URL_TTL_SECONDS * 1000);
  assert.ok(CLOUD_PREVIEW_REFRESH_RETRY_MS > 0);
  assert.ok(CLOUD_PREVIEW_REFRESH_RETRY_MS < CLOUD_PREVIEW_URL_TTL_SECONDS * 1000 - CLOUD_PREVIEW_REFRESH_INTERVAL_MS);
});
