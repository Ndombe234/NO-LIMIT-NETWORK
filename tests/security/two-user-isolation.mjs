import assert from "node:assert/strict";
import { createClient } from "@supabase/supabase-js";

const required = [
  "NLMN_SUPABASE_URL",
  "NLMN_SUPABASE_PUBLISHABLE_KEY",
  "NLMN_TEST_USER_A_EMAIL",
  "NLMN_TEST_USER_A_PASSWORD",
  "NLMN_TEST_USER_B_EMAIL",
  "NLMN_TEST_USER_B_PASSWORD"
];

for (const name of required) {
  if (!process.env[name]) {
    throw new Error("Missing required environment variable: " + name);
  }
}

const supabaseUrl = process.env.NLMN_SUPABASE_URL;
const publishableKey = process.env.NLMN_SUPABASE_PUBLISHABLE_KEY;
const makeClient = () => createClient(supabaseUrl, publishableKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false
  }
});

const clientA = makeClient();
const clientB = makeClient();
const probeId = "rls-" + globalThis.crypto.randomUUID();
const moduleKey = "workspace_settings";
const mediaId = "security-probe-" + probeId;
let userA;
let userB;
let objectPath;
let uploadedByA = false;
let foreignObjectPath;

async function signIn(client, email, password, label) {
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw new Error(label + " sign-in failed: " + error.message);
  if (!data.user) throw new Error(label + " sign-in returned no user.");
  return data.user;
}

async function expectNoRows(query, message) {
  const { data, error } = await query;
  if (error) throw error;
  assert.deepEqual(data || [], [], message);
}

async function run() {
  userA = await signIn(clientA, process.env.NLMN_TEST_USER_A_EMAIL, process.env.NLMN_TEST_USER_A_PASSWORD, "Test user A");
  userB = await signIn(clientB, process.env.NLMN_TEST_USER_B_EMAIL, process.env.NLMN_TEST_USER_B_PASSWORD, "Test user B");
  assert.notEqual(userA.id, userB.id, "The two test accounts must be independent.");

  for (const [client, label] of [[clientA, "A"], [clientB, "B"]]) {
    const { data, error } = await client
      .from("workspace_documents")
      .select("module_key")
      .eq("module_key", moduleKey)
      .maybeSingle();
    if (error) throw error;
    if (data) {
      throw new Error("Test user " + label + " already has a workspace_settings document. Use two new, dedicated test accounts; this script refuses to overwrite existing data.");
    }
  }

  const payloadA = { __nlnm_security_probe: probeId, owner: "A" };
  const payloadB = { __nlnm_security_probe: probeId, owner: "B" };

  const { data: savedA, error: saveAError } = await clientA.rpc("save_nlnm_workspace_document", {
    p_module_key: moduleKey,
    p_payload: payloadA,
    p_expected_revision: 0
  });
  if (saveAError) throw saveAError;
  assert.equal((Array.isArray(savedA) ? savedA[0] : savedA)?.revision, 1, "User A should create revision 1.");

  await expectNoRows(
    clientB.from("workspace_documents").select("module_key,payload").eq("owner_id", userA.id).eq("module_key", moduleKey),
    "User B must not read user A's document."
  );

  await expectNoRows(
    clientB.from("workspace_documents").update({ payload: { ...payloadA, tampered: true } })
      .eq("owner_id", userA.id).eq("module_key", moduleKey).select("module_key"),
    "User B must not update user A's document."
  );

  await expectNoRows(
    clientB.from("workspace_documents").delete()
      .eq("owner_id", userA.id).eq("module_key", moduleKey).select("module_key"),
    "User B must not delete user A's document."
  );

  const { data: stillA, error: stillAError } = await clientA
    .from("workspace_documents").select("payload,revision")
    .eq("module_key", moduleKey).maybeSingle();
  if (stillAError) throw stillAError;
  assert.equal(stillA?.payload?.__nlnm_security_probe, probeId, "User A's document must remain intact.");
  assert.equal(stillA?.revision, 1);

  const { data: savedB, error: saveBError } = await clientB.rpc("save_nlnm_workspace_document", {
    p_module_key: moduleKey,
    p_payload: payloadB,
    p_expected_revision: 0
  });
  if (saveBError) throw saveBError;
  assert.equal((Array.isArray(savedB) ? savedB[0] : savedB)?.revision, 1, "User B should create an isolated revision 1.");

  const { data: visibleB, error: visibleBError } = await clientB
    .from("workspace_documents").select("payload")
    .eq("module_key", moduleKey).maybeSingle();
  if (visibleBError) throw visibleBError;
  assert.equal(visibleB?.payload?.owner, "B");

  await expectNoRows(
    clientA.from("workspace_documents").select("module_key,payload")
      .eq("owner_id", userB.id).eq("module_key", moduleKey),
    "User A must not read user B's document."
  );

  const { error: staleError } = await clientA.rpc("save_nlnm_workspace_document", {
    p_module_key: moduleKey,
    p_payload: { ...payloadA, stale: true },
    p_expected_revision: 0
  });
  assert.ok(staleError, "A stale revision must be rejected.");
  assert.equal(staleError.code, "40001", "A stale revision should return the documented serialization conflict.");

  const file = new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 0])], { type: "image/png" });
  objectPath = userA.id + "/" + probeId + "/probe.txt";
  const { error: uploadError } = await clientA.storage.from("nlmn-media").upload(objectPath, file, {
    contentType: "text/plain",
    upsert: false
  });
  if (uploadError) throw uploadError;
  uploadedByA = true;

  const { error: metadataError } = await clientA.from("workspace_media_assets").insert({
    id: mediaId,
    owner_id: userA.id,
    object_path: objectPath,
    file_name: "probe.png",
    mime_type: "image/png",
    byte_size: file.size,
    notes: "Temporary two-user RLS test",
    local_source_id: null
  });
  if (metadataError) throw metadataError;

  await expectNoRows(
    clientB.from("workspace_media_assets").select("id").eq("id", mediaId),
    "User B must not read user A's media metadata."
  );

  await expectNoRows(
    clientB.from("workspace_media_assets").delete()
      .eq("owner_id", userA.id).eq("id", mediaId).select("id"),
    "User B must not delete user A's media metadata."
  );

  const { error: foreignMetadataInsert } = await clientB.from("workspace_media_assets").insert({
    id: "foreign-" + mediaId,
    owner_id: userA.id,
    object_path: objectPath,
    file_name: "foreign-probe.png",
    mime_type: "image/png",
    byte_size: file.size,
    notes: "Must be rejected by RLS"
  });
  assert.ok(foreignMetadataInsert, "User B must not insert media metadata for user A.");

  foreignObjectPath = userA.id + "/" + probeId + "/foreign-from-b.txt";
  const { error: foreignUploadError } = await clientB.storage.from("nlmn-media").upload(foreignObjectPath, file, {
    contentType: "text/plain",
    upsert: false
  });
  assert.ok(foreignUploadError, "User B must not upload into user A's storage folder.");

  const { data: deniedDownload, error: deniedDownloadError } = await clientB.storage
    .from("nlmn-media").download(objectPath);
  assert.ok(deniedDownloadError || !deniedDownload, "User B must not download user A's private media object.");

  const { data: deniedDelete, error: deniedDeleteError } = await clientB.storage
    .from("nlmn-media").remove([objectPath]);
  assert.ok(deniedDeleteError || !deniedDelete?.some((entry) => entry.name === objectPath.split("/").slice(-1)[0]),
    "User B must not delete user A's private media object.");

  const { data: ownerDownload, error: ownerDownloadError } = await clientA.storage
    .from("nlmn-media").download(objectPath);
  if (ownerDownloadError) throw ownerDownloadError;
  assert.ok(ownerDownload, "User A must be able to download their own media object.");

  console.log("PASS: two independent Auth users are isolated for workspace documents, media metadata and private Storage objects.");
  console.log("PASS: stale document revisions are rejected with SQLSTATE 40001.");
}

async function cleanup() {
  if (userA) {
    const ownedPaths = [uploadedByA ? objectPath : null, foreignObjectPath].filter(Boolean);
    if (ownedPaths.length) {
      await clientA.storage.from("nlmn-media").remove(ownedPaths).catch(() => undefined);
    }
    await clientA.from("workspace_media_assets").delete().eq("id", "foreign-" + mediaId).catch(() => undefined);
    await clientA.from("workspace_media_assets").delete().eq("id", mediaId).catch(() => undefined);
    await clientA.from("workspace_documents").delete().eq("module_key", moduleKey).catch(() => undefined);
  }
  if (userB) {
    await clientB.from("workspace_documents").delete().eq("module_key", moduleKey).catch(() => undefined);
  }
  await Promise.all([
    clientA.auth.signOut().catch(() => undefined),
    clientB.auth.signOut().catch(() => undefined)
  ]);
}

try {
  await run();
} finally {
  await cleanup();
}
