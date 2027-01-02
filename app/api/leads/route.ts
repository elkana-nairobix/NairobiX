import { createHash } from "node:crypto";
import { allowPublicRequest, readLimitedJson } from "@/lib/public-request";
import { NextResponse, after } from "next/server";
import { submitLead } from "@/lib/leads";
import { requestContext, sendMetaEvent, type MetaServerEvent } from "@/lib/meta-capi";

// Forms whose success is a Meta conversion (mirrors lib/analytics.ts).
const META_EVENT_FOR_FORM: Record<string, MetaServerEvent["eventName"]> = {
  "get-started": "Lead",
  "business-growth-audit": "Lead",
  "request-solution": "Lead",
  contact: "Contact",
  "general-enquiry": "Contact",
};

function sanitizeString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const recentLeadReferences = new Map<string, { createdAt: number; fingerprint?: string }>();
const pendingLeadReferences = new Set<string>();

export async function POST(request: Request) {
  if (!allowPublicRequest(request, "leads")) return new Response("Too many requests.", { status: 429 });
  try {
    let json: unknown;
    try { json = await readLimitedJson(request); } catch { return new Response("Invalid or oversized request.", { status: 400 }); }

    if (!isRecord(json)) {
      return NextResponse.json({ success: false, error: "Invalid form payload." }, { status: 400 });
    }

    const formType = sanitizeString(json.formType);
    const reference = sanitizeString(json.Lead_Reference);
    const website = formType === "general-enquiry" || formType === "get-started";
    const leadReference = reference ? formType + ":" + reference : "";
    // Tracking IDs change on retry. Bind a confirmed reference to its form fields only.
    const fingerprint = website ? createHash("sha256").update(JSON.stringify([
      json.name, json.email, json.company, json.message, json.phone, json.website, json.solutions, json.objectives,
    ])).digest("hex") : undefined;
    const now = Date.now();

    if (leadReference) {
      for (const [reference, { createdAt }] of recentLeadReferences) {
        if (now - createdAt > 10 * 60 * 1000) recentLeadReferences.delete(reference);
      }
      const previous = recentLeadReferences.get(leadReference);
      if (previous) {
        if (previous.fingerprint !== fingerprint) {
          return NextResponse.json({ success: false, error: "This reference has already been used." }, { status: 409 });
        }
        return NextResponse.json({ success: true, message: "Form submitted successfully." }, { status: 200 });
      }
    }

    if (leadReference && pendingLeadReferences.has(leadReference)) {
      return NextResponse.json({ success: false, error: "This submission is already being processed. Please wait." }, { status: 409 });
    }
    if (leadReference) pendingLeadReferences.add(leadReference);
    let result;
    try { result = await submitLead(formType, json); } finally { if (leadReference) pendingLeadReferences.delete(leadReference); }

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: result.status });
    }

    if (leadReference) recentLeadReferences.set(leadReference, { createdAt: Date.now(), fingerprint });

    // Server-side conversion, sent after the response so it never slows the visitor down.
    const metaEvent = META_EVENT_FOR_FORM[formType];
    const context = requestContext(request, json);
    if (metaEvent && context.eventId && !context.optedOut) {
      after(() =>
        sendMetaEvent({
          eventName: metaEvent,
          eventId: context.eventId!,
          sourceUrl: context.sourceUrl,
          fbp: context.fbp,
          fbc: context.fbc,
          ip: context.ip,
          userAgent: context.userAgent,
        }),
      );
    }

    return NextResponse.json({ success: true, message: "Form submitted successfully." }, { status: 200 });
  } catch {
    console.error("Lead submission failed");

    return NextResponse.json(
      {
        success: false,
        error: "We couldn't confirm your submission. Please contact us before retrying.",
      },
      { status: 500 }
    );
  }
}
