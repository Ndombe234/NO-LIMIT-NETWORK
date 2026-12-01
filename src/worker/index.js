const CAPABILITY_IDS = [
  "CAP-01","CAP-02","CAP-03","CAP-04","CAP-05",
  "CAP-06","CAP-07","CAP-08","CAP-09","CAP-10",
  "CAP-11","CAP-12","CAP-13","CAP-14","CAP-15",
  "CAP-16","CAP-17","CAP-18","CAP-19","CAP-20"
];

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store, private",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer"
};

const json = (body, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...JSON_HEADERS, ...extraHeaders }
  });

function isConfigured(env) {
  return Boolean(
    env.SUPABASE_URL &&
    env.SUPABASE_PUBLISHABLE_KEY &&
    env.SUPABASE_SERVICE_ROLE_KEY &&
    env.NLMN_OWNER_USER_ID &&
    env.NLMN_CREDENTIAL_KEK_V1
  );
}

function base64(bytes) {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function fromBase64(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function hex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function parseJson(text, fallback = null) {
  try { return JSON.parse(text); } catch { return fallback; }
}

function sameOrigin(request) {
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(request.url).origin;
}

async function authenticateOwner(request, env) {
  if (!isConfigured(env)) {
    return { error: json({ error: "API Manager backend is not configured." }, 503) };
  }

  const authorization = request.headers.get("authorization") || "";
  if (!authorization.startsWith("Bearer ")) {
    return { error: json({ error: "Authentication required." }, 401) };
  }

  const response = await fetch(new URL("/auth/v1/user", env.SUPABASE_URL), {
    headers: {
      apikey: env.SUPABASE_PUBLISHABLE_KEY,
      authorization
    }
  });

  if (!response.ok) return { error: json({ error: "Authentication required." }, 401) };

  const user = parseJson(await response.text());
  if (!user?.id || user.id !== env.NLMN_OWNER_USER_ID) {
    return { error: json({ error: "Owner access required." }, 403) };
  }

  return { user };
}

async function supabaseRest(env, path, options = {}) {
  const url = new URL(path.replace(/^\//, ""), env.SUPABASE_URL + "/");
  const headers = new Headers({
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    "content-type": "application/json"
  });
  if (options.prefer) headers.set("prefer", options.prefer);
  if (options.range) headers.set("range", options.range);

  const response = await fetch(url, {
    method: options.method || "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body)
  });

  const text = await response.text();
  if (!response.ok) {
    // Never forward Postgres/PostgREST error text: it may include sensitive data.
    throw new Error("NLMN_DATABASE_REQUEST_FAILED");
  }
  return { data: parseJson(text, []), headers: response.headers, status: response.status };
}

async function audit(env, actorId, action, entityType, entityId, details = {}) {
  await supabaseRest(env, "/rest/v1/nlmn_admin_audit_events", {
    method: "POST",
    prefer: "return=minimal",
    body: { actor_id: actorId, action, entity_type: entityType, entity_id: entityId, details }
  });
}

async function encryptCredentialSecret(secret, credentialId, providerId, env) {
  const rootBytes = fromBase64(env.NLMN_CREDENTIAL_KEK_V1);
  if (rootBytes.length !== 32) throw new Error("NLMN_KEY_CONFIGURATION_INVALID");

  const rootKey = await crypto.subtle.importKey("raw", rootBytes, "AES-GCM", false, ["encrypt"]);
  const dekBytes = crypto.getRandomValues(new Uint8Array(32));
  const dekKey = await crypto.subtle.importKey("raw", dekBytes, "AES-GCM", false, ["encrypt"]);
  const secretNonce = crypto.getRandomValues(new Uint8Array(12));
  const wrappedDekNonce = crypto.getRandomValues(new Uint8Array(12));
  const associatedData = new TextEncoder().encode(`nlnm:${credentialId}:${providerId}:v1`);
  const dekContext = new TextEncoder().encode(`nlnm-dek:${credentialId}:v1`);
  const plaintext = new TextEncoder().encode(secret);

  try {
    const encryptedSecret = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: secretNonce, additionalData: associatedData },
      dekKey,
      plaintext
    );
    const wrappedDek = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: wrappedDekNonce, additionalData: dekContext },
      rootKey,
      dekBytes
    );
    const digest = await crypto.subtle.digest("SHA-256", plaintext);
    return {
      encrypted_secret: base64(new Uint8Array(encryptedSecret)),
      secret_nonce: base64(secretNonce),
      wrapped_dek: base64(new Uint8Array(wrappedDek)),
      wrapped_dek_nonce: base64(wrappedDekNonce),
      key_version: "v1",
      key_fingerprint: hex(new Uint8Array(digest)).slice(0, 12)
    };
  } finally {
    rootBytes.fill(0);
    dekBytes.fill(0);
    plaintext.fill(0);
  }
}

async function readJsonBody(request, maxBytes = 12000) {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > maxBytes) return null;
  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) return null;
  return parseJson(text);
}

async function handleAdmin(request, env, actor) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/admin\/?/, "");
  const method = request.method.toUpperCase();

  if (method === "GET" && path === "capabilities") {
    const result = await supabaseRest(
      env,
      "/rest/v1/nlmn_capabilities?select=id,slug,name,description,sort_order,active&order=sort_order.asc"
    );
    return json({ capabilities: result.data });
  }

  if (method === "GET" && path === "providers") {
    const result = await supabaseRest(
      env,
      "/rest/v1/nlmn_provider_registry?select=id,slug,display_name,docs_url,adapter_key,adapter_version,adapter_status,compliance_status,created_at,capabilities:nlmn_provider_capabilities(capability_id,support_status)&order=created_at.desc&limit=200"
    );
    return json({ providers: result.data });
  }

  if (method === "POST" && path === "providers") {
    const body = await readJsonBody(request, 8000);
    if (!body) return json({ error: "Invalid or oversized request body." }, 400);
    const slug = String(body.slug || "").trim().toLowerCase();
    const displayName = String(body.displayName || "").trim();
    const docsUrl = String(body.docsUrl || "").trim();
    const capabilities = Array.isArray(body.capabilityIds)
      ? [...new Set(body.capabilityIds)]
      : [];

    if (!/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/.test(slug)) {
      return json({ error: "Provider ID must contain 3–64 lowercase letters, digits or hyphens." }, 400);
    }
    if (displayName.length < 2 || displayName.length > 80) {
      return json({ error: "Provider name must contain 2–80 characters." }, 400);
    }
    if (docsUrl && (!docsUrl.startsWith("https://") || docsUrl.length > 500)) {
      return json({ error: "Documentation link must use HTTPS." }, 400);
    }
    if (!capabilities.length || capabilities.some((id) => !CAPABILITY_IDS.includes(id))) {
      return json({ error: "Choose at least one valid NLMN capability." }, 400);
    }

    const created = await supabaseRest(env, "/rest/v1/nlmn_provider_registry", {
      method: "POST",
      prefer: "return=representation",
      body: [{
        slug,
        display_name: displayName,
        docs_url: docsUrl || null,
        adapter_status: "NOT_IMPLEMENTED",
        compliance_status: "NOT_REVIEWED",
        created_by: actor.id
      }]
    });
    const provider = created.data?.[0];
    if (!provider?.id) throw new Error("NLMN_PROVIDER_CREATE_FAILED");

    try {
      await supabaseRest(env, "/rest/v1/nlmn_provider_capabilities", {
        method: "POST",
        prefer: "return=minimal",
        body: capabilities.map((capabilityId) => ({
          provider_id: provider.id,
          capability_id: capabilityId,
          support_status: "PENDING_ADAPTER"
        }))
      });
      await audit(env, actor.id, "provider.registered", "provider", provider.id, {
        slug,
        capability_ids: capabilities,
        adapter_status: "NOT_IMPLEMENTED",
        compliance_status: "NOT_REVIEWED"
      });
    } catch (error) {
      await supabaseRest(env, `/rest/v1/nlmn_provider_registry?id=eq.${provider.id}`, {
        method: "DELETE",
        prefer: "return=minimal"
      }).catch(() => {});
      throw error;
    }
    return json({ provider }, 201);
  }

  if (method === "GET" && path === "credentials") {
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") || 50)));
    const offset = Math.max(0, Number(url.searchParams.get("offset") || 0));
    const capabilityId = url.searchParams.get("capability");
    if (capabilityId && !CAPABILITY_IDS.includes(capabilityId)) {
      return json({ error: "Unknown capability." }, 400);
    }
    const select = "id,label,environment,status,key_fingerprint,created_at,updated_at,last_tested_at,provider:nlmn_provider_registry(id,slug,display_name,adapter_status,compliance_status),assignments:nlmn_api_credential_assignments(capability_id,priority,enabled)";
    let path = `/rest/v1/nlmn_api_credentials?select=${encodeURIComponent(select)}&order=created_at.desc&limit=${limit}&offset=${offset}`;
    if (capabilityId) {
      const assignments = await supabaseRest(
        env,
        `/rest/v1/nlmn_api_credential_assignments?select=credential_id&capability_id=eq.${capabilityId}&limit=${limit}&offset=${offset}`
      );
      const ids = [...new Set((assignments.data || []).map((row) => row.credential_id))];
      if (!ids.length) return json({ credentials: [], limit, offset, hasMore: false });
      path += `&id=in.(${ids.join(",")})`;
    }
    const result = await supabaseRest(env, path);
    return json({
      credentials: result.data,
      limit,
      offset,
      hasMore: result.data.length === limit
    });
  }

  if (method === "POST" && path === "credentials") {
    const body = await readJsonBody(request, 12000);
    if (!body) return json({ error: "Invalid or oversized request body." }, 400);
    const providerId = String(body.providerId || "");
    const label = String(body.label || "").trim();
    const environmentName = String(body.environment || "test");
    const secret = typeof body.apiKey === "string" ? body.apiKey.trim() : "";
    const capabilities = Array.isArray(body.capabilityIds)
      ? [...new Set(body.capabilityIds)]
      : [];

    if (!/^[0-9a-f-]{36}$/i.test(providerId)) return json({ error: "Choose a valid provider." }, 400);
    if (label.length < 1 || label.length > 80) return json({ error: "Credential label must contain 1–80 characters." }, 400);
    if (!["development","test","production"].includes(environmentName)) return json({ error: "Invalid environment." }, 400);
    if (secret.length < 8 || secret.length > 4096 || /[\r\n]/.test(secret)) {
      return json({ error: "API key must contain 8–4096 characters on one line." }, 400);
    }
    if (!capabilities.length || capabilities.some((id) => !CAPABILITY_IDS.includes(id))) {
      return json({ error: "Choose at least one valid NLMN capability." }, 400);
    }

    const providerResult = await supabaseRest(
      env,
      `/rest/v1/nlmn_provider_registry?id=eq.${providerId}&select=id,slug,adapter_status,compliance_status&limit=1`
    );
    const provider = providerResult.data?.[0];
    if (!provider) return json({ error: "Provider not found." }, 404);

    const declared = await supabaseRest(
      env,
      `/rest/v1/nlmn_provider_capabilities?provider_id=eq.${providerId}&select=capability_id&limit=100`
    );
    const supported = new Set((declared.data || []).map((row) => row.capability_id));
    if (capabilities.some((id) => !supported.has(id))) {
      return json({ error: "One or more selected capabilities are not registered for this provider." }, 400);
    }

    const credentialId = crypto.randomUUID();
    const encrypted = await encryptCredentialSecret(secret, credentialId, providerId, env);
    const metadata = await supabaseRest(env, "/rest/v1/nlmn_api_credentials", {
      method: "POST",
      prefer: "return=representation",
      body: [{
        id: credentialId,
        provider_id: providerId,
        label,
        environment: environmentName,
        status: "PENDING_ADAPTER",
        key_fingerprint: encrypted.key_fingerprint,
        created_by: actor.id
      }]
    });

    try {
      const stored = await supabaseRest(env, "/rest/v1/rpc/nlnm_store_provider_credential_secret", {
        method: "POST",
        prefer: "return=minimal",
        body: {
          p_credential_id: credentialId,
          p_encrypted_secret: encrypted.encrypted_secret,
          p_secret_nonce: encrypted.secret_nonce,
          p_wrapped_dek: encrypted.wrapped_dek,
          p_wrapped_dek_nonce: encrypted.wrapped_dek_nonce,
          p_key_version: encrypted.key_version
        }
      });
      await supabaseRest(env, "/rest/v1/nlmn_api_credential_assignments", {
        method: "POST",
        prefer: "return=minimal",
        body: capabilities.map((capabilityId) => ({
          credential_id: credentialId,
          provider_id: providerId,
          capability_id: capabilityId,
          enabled: false,
          priority: 100
        }))
      });
      await audit(env, actor.id, "credential.created", "credential", credentialId, {
        provider_id: providerId,
        environment: environmentName,
        capability_ids: capabilities,
        status: "PENDING_ADAPTER",
        fingerprint: encrypted.key_fingerprint
      });
      // Avoid retaining references to plaintext fields beyond this request.
      body.apiKey = "";
      return json({
        credential: {
          ...metadata.data?.[0],
          provider: { id: provider.id, slug: provider.slug },
          assignments: capabilities.map((capability_id) => ({ capability_id, enabled: false }))
        },
        secretReturned: false
      }, 201);
    } catch (error) {
      body.apiKey = "";
      await supabaseRest(env, `/rest/v1/rpc/nlnm_delete_provider_credential_secret`, {
        method: "POST",
        prefer: "return=minimal",
        body: { p_credential_id: credentialId }
      }).catch(() => {});
      await supabaseRest(env, `/rest/v1/nlmn_api_credentials?id=eq.${credentialId}`, {
        method: "DELETE",
        prefer: "return=minimal"
      }).catch(() => {});
      throw error;
    }
  }

  const credentialMatch = path.match(/^credentials\/([0-9a-f-]{36})$/i);
  if (method === "PATCH" && credentialMatch) {
    const body = await readJsonBody(request, 1000);
    if (!body || !["DISABLED","REVOKED"].includes(body.status)) {
      return json({ error: "Only disable or revoke actions are available until a provider adapter is verified." }, 400);
    }
    const credentialId = credentialMatch[1];
    const patch = {
      status: body.status,
      revoked_at: body.status === "REVOKED" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    };
    const result = await supabaseRest(env, `/rest/v1/nlmn_api_credentials?id=eq.${credentialId}`, {
      method: "PATCH",
      prefer: "return=representation",
      body: patch
    });
    const credential = result.data?.[0];
    if (!credential) return json({ error: "Credential not found." }, 404);
    await supabaseRest(env, `/rest/v1/nlmn_api_credential_assignments?credential_id=eq.${credentialId}`, {
      method: "PATCH",
      prefer: "return=minimal",
      body: { enabled: false }
    });
    await audit(env, actor.id, body.status === "REVOKED" ? "credential.revoked" : "credential.disabled", "credential", credentialId);
    return json({ credential: { id: credential.id, status: credential.status } });
  }

  return json({ error: "Not found." }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    if (!sameOrigin(request)) return json({ error: "Cross-origin request blocked." }, 403);
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-methods": "GET,POST,PATCH,OPTIONS",
          "access-control-allow-headers": "authorization,content-type",
          "access-control-max-age": "600",
          ...JSON_HEADERS
        }
      });
    }
    if (!url.pathname.startsWith("/api/admin/")) return json({ error: "Not found." }, 404);

    try {
      const authentication = await authenticateOwner(request, env);
      if (authentication.error) return authentication.error;
      return await handleAdmin(request, env, authentication.user);
    } catch {
      return json({ error: "The API Manager request could not be completed." }, 500);
    }
  }
};
