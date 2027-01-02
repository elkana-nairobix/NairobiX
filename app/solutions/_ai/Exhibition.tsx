"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { customer, items, orderTotal, money, invoice } from "./model";
import s from "./ai.module.css";

const questions = [
  [
    "Do you deliver outside Nairobi?",
    "Yes. Delivery is available to selected towns across Kenya. Delivery costs depend on your location.",
    "Sample delivery policy: Deliveries to selected towns are available. Charges vary by destination.",
  ],
  [
    "Can I place a wholesale order?",
    "Yes. Wholesale enquiries are handled by our sales team, who can confirm quantities, availability and pricing.",
    "Sample wholesale policy: Sales representatives confirm bulk order requirements and commercial terms.",
  ],
  [
    "Can I get a special discount?",
    "Special discounts require approval from our sales team. I can identify this request for human review.",
    "Sample approval policy: Discounts must be authorized by a sales representative.",
  ],
];
function Assistant() {
  const [index, choose] = useState(-1);
  const current = questions[index];
  return (
    <>
      <div aria-live="polite">
        {!current ? (
          <p className={s.reply}>
            Hello! I can help with product information, deliveries and wholesale
            enquiries. How can I help you?
          </p>
        ) : (
          <>
            <p className={s.sent}>{current[0]}</p>
            <div className={s.reply}>
              {current[1]}
              <strong>
                {index === 2
                  ? "Human review required."
                  : "Based on business policy."}
              </strong>
              <details key={index}>
                <summary>Supporting information</summary>
                {current[2]}
              </details>
            </div>
          </>
        )}
      </div>
      <div className={s.between}>
        <b>Ask a customer question</b>
        <button disabled={!current} onClick={() => choose(-1)}>
          Reset
        </button>
      </div>
      {questions.map(([q], i) => (
        <button
          className={s.option}
          key={q}
          aria-pressed={i === index}
          onClick={() => choose(i)}
        >
          {q}
          <ArrowUpRight size={17} />
        </button>
      ))}
    </>
  );
}

const tasks = [
  [
    "Create order record",
    "Organize order MS-1042.",
    "MS-1042 prepared · " + money(orderTotal),
  ],
  [
    "Prepare fulfilment task",
    "Prepare packing and fulfilment information.",
    "Packing list prepared · " +
      items.map((i) => i.quantity + " " + i.name.toLowerCase()).join(", "),
  ],
  [
    "Notify fulfilment team",
    "Prepare the relevant team notification.",
    "Notification prepared · MS-1042 is ready for packing.",
  ],
];
const destinations = [
  [
    "Zoho CRM",
    "Customer enquiry record",
    customer + " · Packaging materials · New enquiry",
    "hero/icons/zoho-crm.png",
  ],
  [
    "Google Workspace",
    "Team email notification",
    "New supplier enquiry received from " + customer + ".",
    "showcase/google.png",
  ],
  [
    "Microsoft Teams",
    "Assigned enquiry notification",
    "Assigned to wholesale sales team.",
  ],
  [
    "Workflow activity log",
    "Recorded processing outcome",
    "Sample information prepared successfully.",
  ],
];

function Sequence({ integration = false }: { integration?: boolean }) {
  const steps = integration ? destinations : tasks;
  const [step, set] = useState(-1);
  const done = step === steps.length;
  const running = step >= 0 && !done;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => set(step + 1), 850);
    return () => clearTimeout(timer);
  }, [step, running]);
  return (
    <>
      {integration ? (
        <>
          <div className={s.mail}>
            <b>From · {customer}</b>
            <p>
              We’re opening a new store and need a supplier for packaging
              materials.
            </p>
          </div>
          <div className={s.notice}>
            <b>Intelligent integration</b>
            <br />
            Extract details · Validate information · Apply routing rules
          </div>
        </>
      ) : (
        <>
          <div className={s.between}>
            <b>MS-1042 · {customer}</b>New order received
          </div>
          {items.map((item) => (
            <div className={s.between} key={item.name}>
              <span>
                {item.name}
                <br />
                {item.quantity} × {money(item.price)}
              </span>
              {money(item.total)}
            </div>
          ))}
          <div className={s.between}>
            Order total <b>{money(orderTotal)}</b>
          </div>
        </>
      )}
      <ol className={s.track} aria-live="polite">
        {steps.map(([title, hint, result, icon], i) => (
          <li
            key={title}
            aria-current={step === i ? "step" : undefined}
            data-done={step > i}
          >
            {icon && (
              <Image
                alt=""
                src={"/images/technology/" + icon}
                width={26}
                height={26}
              />
            )}
            <b>{title}</b>
            <p>{step > i ? result : step === i ? "Preparing…" : hint}</p>
          </li>
        ))}
      </ol>
      <div className={s.controls}>
        <button
          className={s.run}
          disabled={step >= 0}
          onClick={() =>
            set(
              matchMedia("(prefers-reduced-motion: reduce)").matches
                ? steps.length
                : 0,
            )
          }
        >
          {integration ? "Run sample integration" : "Run automation"}
        </button>
        <button disabled={step < 0} onClick={() => set(-1)}>
          Reset{integration ? " integration" : ""}
        </button>
        <span role="status">
          {done ? "Simulation complete" : running ? "Processing…" : "Ready"}
        </span>
      </div>
    </>
  );
}

function Document() {
  const [mismatch, select] = useState(false);
  const [acted, act] = useState(false);
  const doc = invoice(mismatch);
  function reset(value: boolean) {
    select(value);
    act(false);
  }
  return (
    <>
      <div className={s.controls}>
        {["Matching invoice", "Amount mismatch"].map((label, i) => (
          <button
            key={label}
            aria-pressed={mismatch === !!i}
            onClick={() => {
              if (mismatch !== !!i) reset(!!i);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={s.docs}>
        <div className={s.sheet}>
          <small>Invoice</small>
          <h4>{doc.ref}</h4>
          <b>{doc.supplier}</b>
          <p>Bill to · Morrow Supply</p>
          <p>Purchase order · {doc.po}</p>
          <hr />
          Packaging materials<h4>{money(doc.amount)}</h4>
        </div>
        <div>
          <b>Extracted information</b>
          {[
            ["Invoice", doc.ref],
            ["Supplier", doc.supplier],
            ["Purchase order", doc.po],
            ["Invoice amount", money(doc.amount)],
            ["Expected amount", money(doc.expected)],
            ["Difference", money(doc.difference)],
          ].map(([key, value]) => (
            <div className={s.between} key={key}>
              {key}
              <b>{value}</b>
            </div>
          ))}
        </div>
      </div>
      <div role="status" className={doc.difference ? s.warning : s.notice}>
        {doc.difference ? (
          <>
            <b>Discrepancy detected.</b> Approval blocked. Further investigation
            required. The invoice exceeds the purchase order by{" "}
            {money(doc.difference)}. {acted && "Sample review requested."}
          </>
        ) : (
          <>
            <b>Purchase order matches.</b>{" "}
            {acted
              ? "Sample approved."
              : "Ready for authorized human approval."}
          </>
        )}
      </div>
      <div className={s.controls}>
        <button className={s.run} disabled={acted} data-demo-action="automation" onClick={() => act(true)}>
          {doc.difference ? "Request review" : "Approve sample"}
        </button>
        <button onClick={() => reset(false)}>Reset</button>
      </div>
    </>
  );
}
const demos = [
  {
    title: "AI Assistants & Agents",
    name: "Customer assistant",
    headline: "Helpful intelligence, when it’s needed.",
    body: "Help customers and teams access information, receive guidance and complete supported tasks.",
    list: [
      "Customer assistants",
      "Internal knowledge assistants",
      "AI agents",
      "Knowledge-based assistance",
    ],
    principle:
      "AI understands questions and uses relevant business information to prepare responses.",
    note: "Scripted AI assistant demonstration. Fictional business knowledge.",
    Demo: Assistant,
  },
  {
    title: "Business Process Automation",
    name: "Order operations",
    headline: "Make routine work flow.",
    body: "Automate repetitive activities and keep everyday business processes moving.",
    list: [
      "Order processing",
      "Task automation",
      "Notifications",
      "Routine business administration",
    ],
    principle:
      "Automation executes defined business tasks consistently when an event occurs.",
    note: "Sample order. No actual records or notifications are created.",
    Demo: Sequence,
  },
  {
    title: "Intelligent Workflows",
    name: "Invoice processing",
    headline: "Turn information into useful action.",
    body: "Combine AI, business rules and human judgement to process information.",
    list: [
      "Document processing",
      "Information classification",
      "Validation and exception handling",
      "Intelligent routing",
    ],
    principle:
      "AI extracts information. Business rules validate it. People authorize important decisions.",
    note: "Simulated document extraction and validation. No actual financial transactions.",
    Demo: Document,
  },
  {
    title: "AI & Automation Integration",
    name: "Connected business applications",
    headline: "Make your existing tools work better together.",
    body: "Connect intelligent functionality with the applications your business already uses.",
    list: [
      "CRM integration",
      "API integration",
      "Connected business applications",
      "AI-enabled business systems",
    ],
    principle:
      "Integration connects information and activities across the tools a business uses.",
    note: "Illustrative application integration. No live systems are connected.",
    Demo: () => <Sequence integration />,
  },
];
export function Exhibition() {
  const [active, set] = useState(0);
  const { Demo, name, note } = demos[active];
  return (
    <div className={s.layout}>
      <div className={s.menu}>
        {demos.map(({ title }, i) => (
          <button
            key={title}
            aria-pressed={active === i}
            onClick={() => set(i)}
          >
            <small>0{i + 1}</small>
            {title}
            <ArrowUpRight size={22} />
          </button>
        ))}
      </div>
      <div className={s.canvas}>
        <div className={s.bar}>
          <b>Morrow Supply</b>
          <span aria-live="polite">{name}</span>
        </div>
        <div className={s.inside}>
          <Demo key={active} />
        </div>
        <p className={s.note}>{note}</p>
      </div>
      <div>
        {demos.map(({ headline, body, list, principle }, i) => (
          <div key={headline} hidden={i !== active} className={s.description}>
            <h3>{headline}</h3>
            <p>{body}</p>
            <ul>
              {list.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p>{principle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
