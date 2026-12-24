import { allowPublicRequest, readLimitedJson } from "@/lib/public-request";
import { NextResponse } from "next/server";
import { processProposalResponse, type ProposalErrorCode } from "@/lib/proposal-response";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

const ERROR_STATUS: Record<ProposalErrorCode, number> = {
  invalid_token: 400,
  expired_token: 400,
  invalid_action: 400,
  deal_not_found: 404,
  wrong_stage: 409,
  missing_proposal_link: 409,
  crm_error: 502,
};

export async function POST(request: Request) {
  if (!allowPublicRequest(request, "proposal")) return new Response("Too many requests.", { status: 429 });
  try {
    let json: unknown;
    try { json = await readLimitedJson(request); } catch { return new Response("Invalid or oversized request.", { status: 400 }); }

    if (!isRecord(json)) {
      return NextResponse.json({ status: "error", code: "invalid_token" }, { status: 400 });
    }

    const token = sanitizeString(json.token);
    const action = sanitizeString(json.action);

    if (!token) {
      return NextResponse.json({ status: "error", code: "invalid_token" }, { status: 400 });
    }

    const result = await processProposalResponse(token, action);
    const status = result.status === "error" ? ERROR_STATUS[result.code] : 200;

    return NextResponse.json(result, { status });
  } catch {
    console.error("Integration request failed");
    return NextResponse.json({ status: "error", code: "crm_error" }, { status: 500 });
  }
}
