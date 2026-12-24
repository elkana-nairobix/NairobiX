"use client";

import { useRef, useState } from "react";
import { ProposalProcessing } from "@/components/proposal/ProposalProcessing";
import { ProposalConfirmation } from "@/components/proposal/ProposalConfirmation";
import { ProposalError } from "@/components/proposal/ProposalError";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { trackConversion } from "@/lib/analytics";
import { wait, prefersReducedMotion } from "@/lib/motion";
import type { ProposalAction, ProposalErrorCode, ProposalResponseResult } from "@/lib/proposal-response";

const ANALYTICS_EVENT: Record<ProposalAction, string> = {
  proceed: "proposal_proceed",
  discuss: "proposal_discuss",
  request_changes: "proposal_changes_requested",
};

type ClientState = ProposalResponseResult | null;

/**
 * Orchestrates the response request against /api/proposal/respond. The
 * `requested` ref guards against repeated clicks while the request is pending.
 */
export function ProposalResponseClient({ token, action }: { token: string; action: string }) {
  const [result, setResult] = useState<ClientState>(() =>
    token && action ? null : { status: "error", code: "invalid_token" }
  );
  const requested = useRef(false);

  const [started, setStarted] = useState(false);
  const labels = { proceed: "proceed with the proposal", discuss: "discuss the proposal", request_changes: "request changes to the proposal" };
  const validAction = Object.hasOwn(labels, action) ? action as ProposalAction : null;
  function submit() {
    if (requested.current || !token || !validAction) return;
    setStarted(true);
    requested.current = true;

    const reduceMotion = prefersReducedMotion();
    const minDisplayMs = reduceMotion ? 0 : 700;
    const start = Date.now();

    fetch("/api/proposal/respond", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, action }),
    })
      .then(async (response): Promise<ProposalResponseResult> => {
        const payload: unknown = await response.json();
        if (!payload || typeof payload !== "object") throw new Error("Invalid response");
        const value = payload as Record<string, unknown>;
        const actions = ["proceed", "discuss", "request_changes"];
        const errors = ["invalid_token", "expired_token", "invalid_action", "deal_not_found", "wrong_stage", "missing_proposal_link", "crm_error"];
        if (value.status === "error" && errors.includes(String(value.code))) return value as ProposalResponseResult;
        if ((value.status === "success" || value.status === "duplicate") && actions.includes(String(value.action))) return value as ProposalResponseResult;
        throw new Error("Invalid response");
      })
      .catch(
        (): ProposalResponseResult => ({ status: "error", code: "crm_error" as ProposalErrorCode })
      )
      .then(async (payload) => {
        const elapsed = Date.now() - start;
        if (elapsed < minDisplayMs) {
          await wait(minDisplayMs - elapsed);
        }

        setResult(payload);

        if (payload.status === "success") {
          trackConversion(ANALYTICS_EVENT[payload.action], { form_type: "proposal_response" });
        }
      });
  }

  if (!result && !started) {
    if (!validAction) return <ProposalError code="invalid_action" />;
    return <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.14),transparent_40%)]">
      <Container width="narrow" className="py-20 sm:py-28"><div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-primary)]">NairobiX Growth Proposal</p>
        <Heading as="h1" variant="display-lg" className="mt-6">Confirm your response</Heading>
        <p className="mt-6 text-base leading-7 text-[var(--text-secondary)]">Please confirm that you would like to {labels[validAction!]}.</p>
        <div className="mt-10"><Button onClick={submit}>Confirm response</Button></div>
      </div></Container></section>;
  }
  if (!result) return <ProposalProcessing />;

  if (result.status === "error") {
    return <ProposalError code={result.code} />;
  }

  return <ProposalConfirmation action={result.action} isDuplicate={result.status === "duplicate"} />;
}
