const DEFAULT_ZOHO_ACCOUNTS_URL = "https://accounts.zoho.com";
const DEFAULT_ZOHO_API_URL = "https://www.zohoapis.com";

export type ZohoLeadPayload = Record<string, string | string[] | undefined>;

function sanitizeText(value: unknown): string | undefined {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }

  if (typeof value === "number") {
    return String(value);
  }

  return undefined;
}

function sanitizeArray(value: unknown): string[] | undefined {
  if (Array.isArray(value)) {
    const cleaned = value
      .map((entry) => sanitizeText(entry))
      .filter((entry): entry is string => Boolean(entry));

    return cleaned.length > 0 ? cleaned : undefined;
  }

  return undefined;
}

function normalizeValue(value: unknown): string | string[] | undefined {
  if (Array.isArray(value)) {
    const sanitized = sanitizeArray(value);
    return sanitized && sanitized.length > 0 ? sanitized : undefined;
  }

  return sanitizeText(value);
}

// Zoho access tokens are valid for roughly an hour. Caching in module scope
// (mirroring lib/zoho-bookings.ts) avoids requesting a new one on every CRM
// call, which otherwise trips Zoho's OAuth rate limit under normal traffic —
// this matters more once Deals/Tasks calls stack up per proposal response.
let cachedAccessToken: { token: string; expiresAt: number } | null = null;

// Provider strings can contain submitted data. Never pass through unknown codes or field names.
const leadFields = new Set([
  "Layout", "First_Name", "Last_Name", "Email", "Phone", "Company", "Website", "Lead_Type",
  "Lead_Source", "Lead_Status", "Solutions_of_Interest", "Business_Requirement", "Description",
]);
const providerCodes = new Set([
  "invalid_client", "invalid_client_secret", "invalid_code", "invalid_grant", "invalid_token",
  "invalid_scope", "access_denied", "invalid_request", "server_error", "unauthorized_client",
  "INVALID_TOKEN", "INVALID_OAUTHTOKEN", "OAUTH_SCOPE_MISMATCH", "AUTHENTICATION_FAILURE",
  "AUTHORIZATION_FAILED", "NO_PERMISSION", "INVALID_MODULE", "INVALID_URL_PATTERN", "INVALID_REQUEST",
  "INVALID_DATA", "INVALID_FIELD", "MANDATORY_NOT_FOUND", "DUPLICATE_DATA", "NOT_SUPPORTED",
  "FEATURE_NOT_SUPPORTED", "LIMIT_EXCEEDED", "TOO_MANY_REQUESTS", "API_LIMIT_EXCEEDED",
  "INTERNAL_ERROR", "RECORD_LOCKED", "INVALID_LAYOUT", "INVALID_PICKLIST_VALUE",
]);
type Stage = "configuration" | "oauth_refresh" | "oauth_region" | "crm_request" | "crm_record" | "crm_confirmation";

function diagnostic(stage: Stage, upstreamStatus?: number, code?: unknown, field?: unknown) {
  return {
    stage,
    upstreamStatus,
    zohoCode: typeof code === "string" && providerCodes.has(code) ? code : undefined,
    field: typeof field === "string" && leadFields.has(field) ? field : undefined,
  };
}

type ZohoTokenResult = { ok: true; token: string } |
  { ok: false; error: string; diagnostic: ReturnType<typeof diagnostic> };

let refreshing: Promise<ZohoTokenResult> | undefined;

async function getZohoAccessToken(): Promise<ZohoTokenResult> {
  if (cachedAccessToken && cachedAccessToken.expiresAt > Date.now()) {
    return { ok: true, token: cachedAccessToken.token };
  }

  refreshing ??= refreshAccessToken().finally(() => { refreshing = undefined; });
  return refreshing;
}

async function refreshAccessToken(): Promise<ZohoTokenResult> {
  const clientId = process.env.ZOHO_CLIENT_ID;
  const clientSecret = process.env.ZOHO_CLIENT_SECRET;
  const refreshToken = process.env.ZOHO_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return {
      ok: false,
      error: "Zoho credentials are not configured.",
      diagnostic: diagnostic("configuration"),
    };
  }

  const tokenUrl = `${process.env.ZOHO_ACCOUNTS_URL || DEFAULT_ZOHO_ACCOUNTS_URL}/oauth/v2/token`;
  const tokenResponse = await fetch(tokenUrl, {
    redirect: "error",
    signal: AbortSignal.timeout(15000),
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      refresh_token: refreshToken,
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "refresh_token",
    }),
  });

  // Accounts can return an OAuth error in either a 2xx or a non-2xx body.
  const tokenData: {
    access_token?: string;
    api_domain?: string;
    error?: string;
    expires_in?: number;
  } | null = await tokenResponse.json().catch(() => null);
  const domain = (process.env.ZOHO_API_URL || DEFAULT_ZOHO_API_URL).replace(/\/+$/, "");
  const mismatch = tokenData?.api_domain && tokenData.api_domain !== domain;
  if (!tokenResponse.ok || tokenData?.error || typeof tokenData?.access_token !== "string" ||
      !tokenData.access_token.trim() || mismatch) {
    return {
      ok: false,
      error: "We couldn't establish a secure CRM connection right now.",
      diagnostic: diagnostic(mismatch ? "oauth_region" : "oauth_refresh", tokenResponse.status, tokenData?.error),
    };
  }

  const expiresInMs = (tokenData.expires_in ?? 3600) * 1000;
  cachedAccessToken = {
    token: tokenData.access_token,
    expiresAt: Date.now() + expiresInMs - 60_000,
  };

  return { ok: true, token: tokenData.access_token };
}

export async function createZohoLead(data: ZohoLeadPayload, layout?: string) {
  const domain = (process.env.ZOHO_API_URL || DEFAULT_ZOHO_API_URL).replace(/\/+$/, "");
  const crmUrl = domain + (layout ? "/crm/v8/Leads" : "/crm/v2/Leads");
  const record = Object.fromEntries(
    Object.entries(data)
      .filter(([, value]) => value !== undefined && value !== null && value !== "")
      .map(([key, value]) => [key, normalizeValue(value) ?? value])
  );
  const lead = layout ? { ...record, Layout: { id: layout } } : record;
  const body = JSON.stringify({ data: [lead] });
  const failure = { ok: false, error: "We couldn't confirm your submission." } as const;

  for (let attempt = 0; ; attempt++) {
    let auth: ZohoTokenResult;
    try {
      auth = await getZohoAccessToken();
    } catch (error) {
      if (!layout) throw error;
      return { ...failure, diagnostic: diagnostic("oauth_refresh") };
    }
    if (!auth.ok) return { ...auth, rejected: true } as const;
    let response: Response;
    try {
      response = await fetch(crmUrl, {
        signal: AbortSignal.timeout(15000),
        redirect: "error",
        method: "POST",
        headers: {
          Authorization: `Zoho-oauthtoken ${auth.token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body,
      });
    } catch (error) {
      if (!layout) throw error;
      return { ...failure, diagnostic: diagnostic("crm_request") };
    }
    const result = await response.json().catch(() => null);
    // Only a pre-write authentication failure permits one replay.
    if (response.status === 401 && !result?.data &&
        ["INVALID_TOKEN", "INVALID_OAUTHTOKEN"].includes(result?.code)) {
      if (cachedAccessToken?.token === auth.token) cachedAccessToken = null;
      if (attempt === 0) continue;
    }
    const created = Array.isArray(result?.data) ? result.data[0] : undefined;
    if (response.ok && result?.data?.length === 1 && created?.status === "success" &&
        created.code === "SUCCESS" && typeof created.details?.id === "string" && created.details.id.trim()) {
      return { ok: true } as const;
    }

    const recordError = created?.status === "error";
    const issue = recordError ? created : result;
    const stage = recordError ? "crm_record" : response.ok ? "crm_confirmation" : "crm_request";
    return {
      ...failure,
      rejected: response.status === 401 || (response.ok && recordError),
      diagnostic: diagnostic(stage, response.status, issue?.code, issue?.details?.api_name),
    };
  }
}

// The Deal field that carries the proposal URL — confirmed against a live
// Deal record (not the "Website" field, despite the "Growth Proposal Link"
// label suggesting a repurposed field; it's a distinct custom field). Still
// read from an env override so it can be corrected without a redeploy if
// the API name ever changes.
const PROPOSAL_LINK_FIELD = process.env.ZOHO_PROPOSAL_LINK_FIELD || "Growth_Proposal_Link";

type ZohoCrmResult<T> = { ok: true; data: T } | { ok: false; error: string };

async function zohoCrmRequest<T>(
  method: "GET" | "POST" | "PUT",
  path: string,
  body?: unknown
): Promise<ZohoCrmResult<T>> {
  const tokenResult = await getZohoAccessToken();

  if (!tokenResult.ok) {
    return tokenResult;
  }

  const apiUrl = process.env.ZOHO_API_URL || DEFAULT_ZOHO_API_URL;
  const response = await fetch(`${apiUrl}/crm/v2/${path}`, {
    signal: AbortSignal.timeout(15000),
    method,
    headers: {
      Authorization: `Zoho-oauthtoken ${tokenResult.token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    console.error("Integration request failed");
    return {
      ok: false,
      error: `Zoho CRM request failed (${response.status}).`,
    };
  }

  return { ok: true, data: data as T };
}

export type ZohoDeal = {
  id: string;
  Stage?: string;
  Next_Step?: string;
  Owner?: { id?: string; name?: string; email?: string } | null;
  Contact_Name?: { id?: string; name?: string } | null;
  [field: string]: unknown;
};

/** Reads the proposal link off a Deal using the configured field name (see PROPOSAL_LINK_FIELD above). */
export function getProposalLink(deal: ZohoDeal): string | undefined {
  const value = deal[PROPOSAL_LINK_FIELD];
  return typeof value === "string" && value.trim() ? value : undefined;
}

async function fetchZohoDeal(
  dealId: string,
  fields: string[]
): Promise<ZohoCrmResult<ZohoDeal> & { notFound?: boolean }> {
  const result = await zohoCrmRequest<{ data?: Array<Record<string, unknown>> }>(
    "GET",
    `Deals/${encodeURIComponent(dealId)}?fields=${encodeURIComponent(fields.join(","))}`
  );

  if (!result.ok) {
    return result;
  }

  const record = result.data?.data?.[0];

  if (!record) {
    return { ok: false, error: "Deal not found.", notFound: true };
  }

  return { ok: true, data: record as unknown as ZohoDeal };
}

/** GET /crm/v2/Deals/{id} — fetches only the fields the proposal response flow needs. */
export async function getZohoDeal(dealId: string): Promise<ZohoCrmResult<ZohoDeal> & { notFound?: boolean }> {
  return fetchZohoDeal(dealId, ["Stage", "Next_Step", "Owner", "Contact_Name", PROPOSAL_LINK_FIELD]);
}

/**
 * GET /crm/v2/Deals/{id} — the wider field set the proposal-send flow needs
 * to build the email body. Kept separate from getZohoDeal so the response
 * flow's field list (and therefore its behavior) is untouched.
 */
export async function getZohoDealForProposalEmail(
  dealId: string
): Promise<ZohoCrmResult<ZohoDeal> & { notFound?: boolean }> {
  return fetchZohoDeal(dealId, [
    "Stage",
    "Next_Step",
    "Owner",
    "Contact_Name",
    "Account_Name",
    "Desired_Outcomes",
    "Solution_Family",
    PROPOSAL_LINK_FIELD,
  ]);
}

/**
 * PUT /crm/v2/Deals/{id} — updates only the given fields (Stage and/or
 * Next Step for the proposal response flow — see lib/proposal-response.ts).
 * Never touches any other field on the Deal.
 */
export async function updateZohoDealFields(
  dealId: string,
  fields: { Stage?: string; Next_Step?: string }
): Promise<ZohoCrmResult<true>> {
  const result = await zohoCrmRequest<{
    data?: Array<{ status?: string; code?: string; message?: string }>;
  }>("PUT", `Deals/${encodeURIComponent(dealId)}`, { data: [{ id: dealId, ...fields }] });

  if (!result.ok) {
    return result;
  }

  const record = result.data?.data?.[0];

  if (record && record.status !== "success") {
    console.error("Integration request failed");
    return { ok: false, error: `Zoho rejected the deal update (${record.code ?? "UNKNOWN"}).` };
  }

  return { ok: true, data: true };
}

/**
 * PUT /crm/v2/Deals/{id} — writes the signed proposal-response link onto the
 * Deal's Proposal_Response_Link field (see
 * app/api/proposal/generate-response-link/route.ts). Kept separate from
 * updateZohoDealFields so the response flow's mutation surface stays
 * limited to exactly Stage/Next Step.
 */
export async function setProposalResponseLink(
  dealId: string,
  responseLink: string
): Promise<ZohoCrmResult<true>> {
  const result = await zohoCrmRequest<{
    data?: Array<{ status?: string; code?: string; message?: string }>;
  }>("PUT", `Deals/${encodeURIComponent(dealId)}`, {
    data: [{ id: dealId, Proposal_Response_Link: responseLink }],
  });

  if (!result.ok) {
    return result;
  }

  const record = result.data?.data?.[0];

  if (record && record.status !== "success") {
    console.error("Integration request failed");
    return { ok: false, error: `Zoho rejected the response-link update (${record.code ?? "UNKNOWN"}).` };
  }

  return { ok: true, data: true };
}

/**
 * GET /crm/v2/Deals/{id}/Tasks — the Deal's related Tasks, scanned for one
 * with the given Subject. Used to make Task creation idempotent (a new
 * custom field to mark "already responded" isn't available — see
 * lib/proposal-response.ts) without relying solely on timing between the
 * Next Step update and the Task creation call below.
 */
export async function findZohoDealTaskBySubject(
  dealId: string,
  subject: string
): Promise<ZohoCrmResult<boolean>> {
  const result = await zohoCrmRequest<{ data?: Array<{ Subject?: string }> }>(
    "GET",
    `Deals/${encodeURIComponent(dealId)}/Tasks?fields=Subject&per_page=200`
  );

  // Zoho returns a non-2xx (204/no content style 400) when a related list is
  // simply empty — that's "no matching task", not a request failure.
  if (!result.ok) {
    return { ok: true, data: false };
  }

  const found = (result.data?.data ?? []).some((task) => task.Subject === subject);
  return { ok: true, data: found };
}

/**
 * POST /crm/v2/Tasks — creates a Task related to a Deal via the polymorphic
 * What_Id lookup ($se_module disambiguates which module What_Id points to).
 */
export async function createZohoTask(params: {
  subject: string;
  description: string;
  dealId: string;
  ownerId?: string;
  priority?: "High" | "Normal" | "Low";
}): Promise<ZohoCrmResult<{ taskId?: string }>> {
  const taskPayload: Record<string, unknown> = {
    Subject: params.subject,
    Description: params.description,
    What_Id: params.dealId,
    $se_module: "Deals",
    Status: "Not Started",
    Priority: params.priority ?? "Normal",
  };

  if (params.ownerId) {
    taskPayload.Owner = { id: params.ownerId };
  }

  const result = await zohoCrmRequest<{
    data?: Array<{ status?: string; code?: string; message?: string; details?: { id?: string } }>;
  }>("POST", "Tasks", { data: [taskPayload] });

  if (!result.ok) {
    return result;
  }

  const record = result.data?.data?.[0];

  if (!record || record.status !== "success") {
    console.error("Integration request failed");
    return { ok: false, error: `Zoho rejected the task creation (${record?.code ?? "UNKNOWN"}).` };
  }

  return { ok: true, data: { taskId: record.details?.id } };
}

/**
 * GET /crm/v2/Contacts/{id}?fields=Email — the Deal's Contact_Name lookup
 * only carries id/name, so the proposal-send flow needs this second call to
 * reach the actual recipient address.
 */
export async function getZohoContactEmail(
  contactId: string
): Promise<ZohoCrmResult<string | undefined> & { notFound?: boolean }> {
  const result = await zohoCrmRequest<{ data?: Array<{ Email?: string }> }>(
    "GET",
    `Contacts/${encodeURIComponent(contactId)}?fields=Email`
  );

  if (!result.ok) {
    return result;
  }

  const record = result.data?.data?.[0];

  if (!record) {
    return { ok: false, error: "Contact not found.", notFound: true };
  }

  return { ok: true, data: record.Email?.trim() || undefined };
}

const DEFAULT_ZOHO_MAIL_API_URL = "https://mail.zoho.com";
const PROPOSAL_SENDER_ADDRESS = "hello@nairobix.com";

/**
 * POST /api/accounts/{accountId}/messages — Zoho Mail's own send-email API.
 * Used instead of Deluge's `sendmail` because CRM Plus doesn't expose
 * Custom Functions; sends through the same `hello@nairobix.com` mailbox via
 * the Zoho Mail account tied to ZOHO_MAIL_ACCOUNT_ID. Reuses the CRM OAuth
 * token — the underlying refresh token must additionally be granted
 * ZohoMail.messages.CREATE scope, since Zoho access tokens carry whatever
 * scopes the refresh token was originally consented with.
 */
export async function sendZohoMail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<ZohoCrmResult<true>> {
  const accountId = process.env.ZOHO_MAIL_ACCOUNT_ID;

  if (!accountId) {
    return { ok: false, error: "ZOHO_MAIL_ACCOUNT_ID is not configured." };
  }

  const tokenResult = await getZohoAccessToken();

  if (!tokenResult.ok) {
    return tokenResult;
  }

  const mailApiUrl = process.env.ZOHO_MAIL_API_URL || DEFAULT_ZOHO_MAIL_API_URL;
  const response = await fetch(`${mailApiUrl}/api/accounts/${encodeURIComponent(accountId)}/messages`, {
    signal: AbortSignal.timeout(15000),
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${tokenResult.token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      fromAddress: PROPOSAL_SENDER_ADDRESS,
      toAddress: params.to,
      subject: params.subject,
      content: params.html,
      mailFormat: "html",
    }),
  });

  await response.json().catch(() => null);

  if (!response.ok) {
    console.error("Integration request failed");
    return { ok: false, error: `Zoho Mail send failed (${response.status}).` };
  }

  return { ok: true, data: true };
}
