import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import Worker from "../src/worker/index.js";

if (!globalThis.crypto) globalThis.crypto = webcrypto;

const OWNER_ID = "11111111-1111-4111-8111-111111111111";
const OTHER_ID = "22222222-2222-4222-8222-222222222222";
const PROVIDER_ID = "33333333-3333-4333-8333-333333333333";
const API_KEY = "sensitive-test-provider-key-should-never-return";

function configuredEnv() {
  return {
    SUPABASE_URL: "https://nlmn-test.supabase.co",
    SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_only",
    SUPABASE_SERVICE_ROLE_KEY: "service_role_test_only",
    NLMN_OWNER_USER_ID: OWNER_ID,
    NLMN_CREDENTIAL_KEK_V1: Buffer.from(new Uint8Array(32).fill(7)).toString("base64"),
    ASSETS: { fetch: async () => new Response("asset") }
  };
}

function ownerRequest(path, body, method = "GET", token = "valid-owner-token") {
  return new Request(`https://nlmn.example.test/api/admin/${path}`, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { "content-type": "application/json" })
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
}

function mockFetch(t, implementation) {
  const previous = globalThis.fetch;
  globalThis.fetch = implementation;
  t.after(() => { globalThis.fetch = previous; });
}

test("API Manager fails closed when server-only configuration is missing", async () => {
  const response = await Worker.fetch(
    new Request("https://nlmn.example.test/api/admin/capabilities"),
    { ASSETS: { fetch: async () => new Response("asset") } }
  );
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "API Manager backend is not configured." });
});

test("API Manager requires a bearer session", async () => {
  const response = await Worker.fetch(ownerRequest("capabilities", undefined, "GET", ""), configuredEnv());
  assert.equal(response.status, 401);
});

test("API Manager rejects cross-origin requests before accessing Supabase", async (t) => {
  let upstreamCalls = 0;
  mockFetch(t, async () => { upstreamCalls += 1; return Response.json({ id: OWNER_ID }); });
  const request = new Request("https://nlmn.example.test/api/admin/capabilities", {
    headers: {
      origin: "https://attacker.example",
      authorization: "Bearer valid-owner-token"
    }
  });
  const response = await Worker.fetch(request, configuredEnv());
  assert.equal(response.status, 403);
  assert.equal(upstreamCalls, 0);
});

test("API Manager rejects a signed-in user who is not the provisioned owner", async (t) => {
  mockFetch(t, async () => Response.json({ id: OTHER_ID }));
  const response = await Worker.fetch(ownerRequest("capabilities"), configuredEnv());
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { error: "Owner access required." });
});

test("owner can save an encrypted credential without the plaintext key leaving the Worker", async (t) => {
  const upstreamCalls = [];
  mockFetch(t, async (input, init = {}) => {
    const url = new URL(String(input));
    const method = String(init.method || "GET").toUpperCase();
    const body = init.body ? JSON.parse(String(init.body)) : null;
    upstreamCalls.push({ path: url.pathname + url.search, method, body });

    if (url.pathname === "/auth/v1/user") return Response.json({ id: OWNER_ID });
    if (url.pathname === "/rest/v1/nlmn_provider_registry" && method === "GET") {
      return Response.json([{ id: PROVIDER_ID, slug: "test-provider", adapter_status: "NOT_IMPLEMENTED", compliance_status: "NOT_REVIEWED" }]);
    }
    if (url.pathname === "/rest/v1/nlmn_provider_capabilities" && method === "GET") {
      return Response.json([{ capability_id: "CAP-09" }]);
    }
    if (url.pathname === "/rest/v1/nlmn_api_credentials" && method === "POST") {
      return Response.json([{
        id: body[0].id,
        label: body[0].label,
        status: body[0].status,
        key_fingerprint: body[0].key_fingerprint
      }]);
    }
    if (url.pathname === "/rest/v1/rpc/nlnm_store_provider_credential_secret") {
      return new Response(null, { status: 204 });
    }
    if (url.pathname === "/rest/v1/nlmn_api_credential_assignments" && method === "POST") {
      return new Response(null, { status: 201 });
    }
    if (url.pathname === "/rest/v1/nlmn_admin_audit_events" && method === "POST") {
      return new Response(null, { status: 201 });
    }
    return Response.json({ message: "Unexpected test request" }, { status: 500 });
  });

  const request = ownerRequest("credentials", {
    providerId: PROVIDER_ID,
    label: "Test key",
    environment: "test",
    apiKey: API_KEY,
    capabilityIds: ["CAP-09"]
  }, "POST");

  const response = await Worker.fetch(request, configuredEnv());
  assert.equal(response.status, 201);
  const responseBody = await response.json();

  assert.equal(responseBody.secretReturned, false);
  assert.equal(responseBody.credential.status, "PENDING_ADAPTER");
  assert.equal(JSON.stringify(responseBody).includes(API_KEY), false);

  const serializedUpstream = JSON.stringify(upstreamCalls);
  assert.equal(serializedUpstream.includes(API_KEY), false);

  const secretWrite = upstreamCalls.find((call) => call.path === "/rest/v1/rpc/nlnm_store_provider_credential_secret");
  assert.ok(secretWrite, "encrypted secret RPC should be called");
  assert.ok(secretWrite.body.p_encrypted_secret);
  assert.ok(secretWrite.body.p_wrapped_dek);
  assert.equal(secretWrite.body.p_encrypted_secret.includes(API_KEY), false);

  const metadataWrite = upstreamCalls.find((call) => call.path.startsWith("/rest/v1/nlmn_api_credentials") && call.method === "POST");
  assert.ok(metadataWrite);
  assert.equal(metadataWrite.body[0].status, "PENDING_ADAPTER");
  assert.equal("secret" in metadataWrite.body[0], false);
  assert.equal("apiKey" in metadataWrite.body[0], false);
});
