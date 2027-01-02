"use client";
import { useReducer, useState, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  ClipboardList,
  FilePenLine,
  Inbox,
  ListChecks,
} from "lucide-react";
import { advance, customer, initial } from "./model";
import s from "./ai.module.css";

const stages = [
  [
    "Receive",
    "Read enquiry",
    "Automation",
    "The incoming message triggers a configured automation.",
    "A team member opens and reads the incoming message.",
  ],
  [
    "Understand",
    "Enter details",
    "Artificial intelligence",
    "AI extracts the details and classifies the request. Missing fields stay open.",
    "A team member enters the details and notes what’s missing.",
  ],
  [
    "Organize",
    "Create record",
    "Integration",
    "The integration prepares a structured CRM record and routes it according to business rules.",
    "A team member creates the record and assigns it to the sales team.",
  ],
  [
    "Review",
    "Write response",
    "Human review",
    "A person checks the suggested reply and decides what to ask next.",
    "A team member writes the reply and checks it before approval.",
  ],
  [
    "Follow up",
    "Set reminder",
    "Automation",
    "Approval triggers preparation of the follow-up task.",
    "A team member prepares a reminder for wholesale sales.",
  ],
];
const fields = [
  ["Company", customer],
  ["Product", "Packaging cartons"],
  ["Quantity", "200 per month"],
  ["Request", "Wholesale enquiry"],
  ["Delivery location", "Not provided"],
];
const record = [
  ["Company", customer],
  ["Reference", "REF-1048"],
  ["Status", "New enquiry"],
  ["Assigned team", "Wholesale sales"],
  ["Requirement", "200 cartons/month"],
  ["Next action", "Confirm requirements"],
];
const task = [
  ["Task", "Confirm wholesale requirements"],
  ["Assigned to", "Wholesale sales"],
  ["Status", "Awaiting customer information"],
];
function Fields({ rows }: { rows: string[][] }) {
  return (
    <dl>
      {rows.map(([key, value]) => (
        <div key={key} className={s.between}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Day() {
  const [manual, set] = useState(false);
  const [{ stage, approved, revised }, dispatch] = useReducer(advance, initial);
  const day = useRef<HTMLDivElement>(null);
  function navigate(
    action: "previous" | "restart" | "continue",
    pointer: boolean,
  ) {
    dispatch(action);
    if (pointer && matchMedia("(max-width: 900px)").matches)
      day.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  const mode = manual ? 1 : 0;
  const Icon = [Inbox, ClipboardList, FilePenLine, Mail, ListChecks][stage];
  const role = manual ? "Manual activity" : stages[stage][2];
  const title = [
    "Inbox / New wholesale enquiry",
    manual ? "Enquiry form · Manual entry" : "AI-assisted extraction",
    "CRM / Customer enquiry",
    "Draft / Re: New wholesale enquiry",
    "Follow-up task",
  ][stage];
  return (
    <>
      <div className={s.mode}>
        {["Connected workflow", "Manual process"].map((label, i) => (
          <button
            aria-pressed={mode === i}
            key={label}
            onClick={() => {
              if (i !== mode) {
                set(!!i);
                dispatch("restart");
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div ref={day} className={s.day}>
        <ol>
          {stages.map((pair, i) => (
            <li key={pair[0]} aria-current={stage === i ? "step" : undefined}>
              <small>0{i + 1}</small>
              {pair[mode]}
              {i === stage && <ArrowRight />}
            </li>
          ))}
        </ol>
        <div className={s.desk}>
          <div className={s.bar}>
            <span>Morrow Supply</span>
            <span>REF-1048 · {stage + 1} / 5</span>
          </div>
          <div className={s.inside}>
            <div aria-live="polite">
              <small>{role}</small>
              <p>{stages[stage][3 + mode]}</p>
            </div>
            <div className={s.mail}>
              <h3>
                <Icon size={21} />
                {title}
              </h3>
              {stage === 0 && (
                <>
                  <b>From · {customer}</b>
                  <p>
                    Hello, we’re opening a new retail store and need
                    approximately 200 packaging cartons every month. Could you
                    share your wholesale options?
                  </p>
                </>
              )}
              {stage === 1 && (
                <>
                  <Fields rows={fields} />
                  <div className={s.warning}>
                    Missing information identified. Do not invent a delivery
                    location.
                  </div>
                </>
              )}
              {stage === 2 && <Fields rows={record} />}
              {stage === 3 && (
                <>
                  <b>To · {customer}</b>
                  <p aria-live="polite">
                    {revised
                      ? "Thank you for your wholesale enquiry for 200 cartons per month. To help our sales team prepare suitable options, could you confirm your delivery town and preferred carton dimensions?"
                      : "Thank you for your enquiry. We’d be happy to discuss wholesale packaging options. Could you confirm your delivery location and preferred carton dimensions?"}
                  </p>
                  <div
                    role="status"
                    className={approved ? s.notice : s.warning}
                  >
                    <b>
                      {approved
                        ? "Sample draft reviewed and approved."
                        : "Human approval required."}
                    </b>{" "}
                    No pricing or availability commitments have been made.
                  </div>
                  <div className={s.controls}>
                    <button onClick={() => dispatch("revise")}>
                      {revised ? "Restore draft" : "Revise draft"}
                    </button>
                    <button
                      className={s.run}
                      data-demo-action="automation" onClick={() => dispatch("approve")}
                    >
                      {approved ? "Undo approval" : "Approve draft"}
                    </button>
                  </div>
                </>
              )}
              {stage === 4 && approved && (
                <>
                  <h4>Ready for the next step.</h4>
                  <b>Sample process completed.</b>
                  <ul>
                    <li>Customer information organized.</li>
                    <li>Wholesale team identified.</li>
                    <li>Customer response reviewed.</li>
                    <li>Follow-up task prepared.</li>
                  </ul>
                  <Fields rows={task} />
                </>
              )}
            </div>
            <div className={s.between}>
              <button
                disabled={!stage}
                onClick={(event) => navigate("previous", event.detail > 0)}
              >
                <ArrowLeft size={16} /> Previous
              </button>
              <button
                className={s.run}
                disabled={stage === 3 && !approved}
                onClick={(event) =>
                  navigate(
                    stage === 4 ? "restart" : "continue",
                    event.detail > 0,
                  )
                }
              >
                {stage === 4 ? "Restart" : "Continue"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
