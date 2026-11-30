import test from "node:test";
import assert from "node:assert/strict";
import {
  CLOUD_MODULE_KEYS,
  assertCloudAccountOwnership,
  getCloudConflicts,
  getCloudSyncState,
  getPendingCloudWrites,
  getPendingLocalImports,
  isCloudWorkspaceReady,
  resolveCloudConflict,
  scheduleCloudSync
} from "../src/lib/cloud-sync.js";

test("cloud sync stays inactive when public Supabase configuration is absent", async () => {
  assert.equal(isCloudWorkspaceReady(), false);
  assert.deepEqual(getPendingLocalImports(), []);
  assert.deepEqual(getPendingCloudWrites(), []);
  assert.deepEqual(getCloudConflicts(), []);
  await assert.rejects(resolveCloudConflict("projects", "local"), /Connecte-toi à ton espace cloud/);
  assert.equal(scheduleCloudSync("nlmn.projects.v1", []), undefined);
  assert.equal(getCloudSyncState().status, "offline");
});

test("cloud storage key mapping covers all persisted workspace modules", () => {
  assert.equal(CLOUD_MODULE_KEYS.projects, "nlmn.projects.v1");
  assert.equal(CLOUD_MODULE_KEYS.inbox, "nlmn.inbox.v1");
  assert.equal(CLOUD_MODULE_KEYS.scripts, "nlmn.scripts.v1");
  assert.equal(CLOUD_MODULE_KEYS.calendar, "nlmn.content-calendar.v1");
  assert.equal(CLOUD_MODULE_KEYS.storyboards, "nlmn.storyboards.v1");
  assert.equal(CLOUD_MODULE_KEYS.production_briefs, "nlmn.production-briefs.v1");
  assert.equal(CLOUD_MODULE_KEYS.campaigns, "nlmn.campaigns.v1");
  assert.equal(CLOUD_MODULE_KEYS.claims_sources, "nlmn.claims-sources.v1");
  assert.equal(CLOUD_MODULE_KEYS.trend_radar, "nlmn.trend-radar.v1");
  assert.equal(CLOUD_MODULE_KEYS.topic_explorer, "nlmn.topic-explorer.v1");
});


test("cloud account ownership is validated before the local owner marker can change", () => {
  assert.doesNotThrow(() => assertCloudAccountOwnership(null, null, "user-a"));
  assert.doesNotThrow(() => assertCloudAccountOwnership("user-a", "user-a", "user-a"));

  assert.throws(
    () => assertCloudAccountOwnership("user-a", null, "user-b"),
    /déjà associé à un autre compte/
  );
  assert.throws(
    () => assertCloudAccountOwnership(null, "user-a", "user-b"),
    /file de synchronisation d’un autre compte/
  );
  assert.throws(
    () => assertCloudAccountOwnership(null, null, ""),
    /identifiant de compte cloud est requis/
  );
});
