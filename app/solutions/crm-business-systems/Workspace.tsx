"use client";
import Image from "next/image";
import { useReducer, useRef, type Dispatch } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw, Minus, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  account,
  refs,
  initial,
  reduce,
  derive,
  money,
  stages,
  modules,
  roles,
  views,
  type State,
  type Action,
} from "./model";
import s from "./crm.module.css";

const capabilities = [
  [
    "CRM Implementation",
    "Know your customers better.",
    "Customer management · CRM customization · Data migration · Activity management",
  ],
  [
    "Lead & Sales Management",
    "Keep opportunities moving.",
    "Lead management · Sales pipelines · Quotations · Sales reporting",
  ],
  [
    "Business Management Systems",
    "Bring order to everyday operations.",
    "Order management · Inventory · Fulfilment · Business reporting",
  ],
  [
    "Systems Integration",
    "Make information work together.",
    "Application integration · Data synchronization · Connected records",
  ],
];
type Props = {
  state: State;
  data: ReturnType<typeof derive>;
  send: Dispatch<Action>;
};
function Facts({ rows }: { rows: string[][] }) {
  return (
    <dl className={s.facts}>
      {rows.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function Customer({ state, data, send }: Props) {
  return (
    <>
      <small>Customers / {refs[0]}</small>
      <div className={s.heading}>
        <div>
          <h3>{account.name}</h3>Corporate account · {account.location}
        </div>
        <div>
          Opportunity value<strong>{money(data.value)}</strong>
        </div>
      </div>
      <div className={s.switch}>
        {views.map((value) => (
          <button
            key={value}
            aria-pressed={state.view === value}
            onClick={() =>
              send({ type: "module", value: "Customers", view: value })
            }
          >
            {value}
          </button>
        ))}
      </div>
      {state.view === "Overview" ? (
        <>
          <Facts
            rows={[
              ["Primary contact", account.contact],
              ["Account owner", account.owner],
              ["Enquiry source", account.source],
            ]}
          />
          <div className={s.row}>
            <div>
              Customer requirements<strong>{account.requirement}</strong>
            </div>
            {data.requirements}
          </div>
          <div className={s.row}>
            <div>
              Next activity<strong>{data.next}</strong>
            </div>
            <span>{state.scheduled ? "Scheduled" : "Not scheduled"}</span>
          </div>
          <button
            className={s.primary}
            onClick={() => send({ type: "schedule", value: !state.scheduled })}
          >
            {state.scheduled
              ? "Remove sample follow-up"
              : "Schedule sample follow-up"}
          </button>
        </>
      ) : state.view === "Activity" ? (
        <ol className={s.history}>
          {state.events.map((event, i) => (
            <li key={i}>{event}</li>
          ))}
        </ol>
      ) : (
        <>
          <button
            className={s.row}
            onClick={() => send({ type: "module", value: "Sales" })}
          >
            <span>
              Opportunity · {refs[1]}
              <strong>
                {data.stage} · {money(data.value)}
              </strong>
            </span>
            <ArrowUpRight />
          </button>
          {data.ordered ? (
            <button
              className={s.row}
              onClick={() => send({ type: "module", value: "Operations" })}
            >
              <span>
                Sales order · {refs[3]}
                <strong>
                  {data.status} · {refs[4]} / {data.fulfilment}
                </strong>
              </span>
              <ArrowUpRight />
            </button>
          ) : (
            <p>Awaiting a confirmed sales order.</p>
          )}
        </>
      )}
    </>
  );
}
const actions = [
  ["prepare", "Prepare sample quotation"],
  ["accept", "Simulate customer acceptance"],
  ["confirm", "Confirm sample order"],
] as const;
function Sales({ data, send }: Props) {
  const action = actions[data.stageIndex];
  return (
    <>
      <small>Sales / {refs[1]}</small>
      <div className={s.heading}>
        <div>
          <h3>New office furnishing.</h3>
          {account.name} · {account.owner}
        </div>
        <strong>{money(data.value)}</strong>
      </div>
      <ol className={s.progress}>
        {stages.map((stage, i) => (
          <li
            key={stage}
            data-past={i < data.stageIndex}
            aria-current={i === data.stageIndex ? "step" : undefined}
          >
            {i < data.stageIndex ? "✓ " : ""}
            {stage}
          </li>
        ))}
      </ol>
      <div className={s.quote}>
        <div className={s.row}>
          <b>Quotation · {refs[2]}</b>
          {data.quote}
        </div>
        {data.lines.map((line, i) => {
          const index = i === 0 ? 0 : 1;
          return (
            <div className={s.item} key={line.sku}>
              <Image
                alt=""
                width={66}
                height={72}
                src={"/images/solutions/crm/" + line.image + ".webp"}
              />
              <div>
                <b>{line.name}</b>
                <p>
                  {line.sku} · {money(line.price)} each
                </p>
              </div>
              <div
                className={s.count}
                role="group"
                aria-label={line.name + " quantity, " + line.required}
              >
                {[-1, 1].map((delta) => (
                  <button
                    key={delta}
                    aria-label={
                      (delta < 0 ? "Decrease " : "Increase ") +
                      line.unit +
                      " quantity"
                    }
                    disabled={
                      data.locked ||
                      (delta < 0
                        ? line.required === 1
                        : line.required === line.max)
                    }
                    onClick={() =>
                      send({
                        type: "quantity",
                        index,
                        value: line.required + delta,
                      })
                    }
                  >
                    {delta < 0 ? <Minus size={15} /> : <Plus size={15} />}
                  </button>
                ))}
                <b>{line.required}</b>
              </div>
              <b>{money(line.total)}</b>
            </div>
          );
        })}
        <div className={s.row}>
          Subtotal <b>{money(data.value)}</b>
        </div>
        <p>Sample prices exclude applicable taxes and delivery charges.</p>
      </div>
      {data.locked && <p>Accepted quantities are locked.</p>}
      {action ? (
        <button
          className={s.primary}
          onClick={(event) => {
            if (event.detail < 2) send({ type: action[0] });
          }}
        >
          {action[1]}
        </button>
      ) : (
        <>
          <p>Sales order {refs[3]} created in this simulation.</p>
          <button
            className={s.primary}
            onClick={() => send({ type: "module", value: "Operations" })}
          >
            View order in Operations <ArrowUpRight size={18} />
          </button>
        </>
      )}
    </>
  );
}
function Stock({
  data,
  warningId,
}: {
  data: Props["data"];
  warningId?: string;
}) {
  return (
    <>
      <table className={s.stock}>
        <caption className="sr-only">Inventory availability in units</caption>
        <thead>
          <tr>
            <th>Product</th>
            <th>Required</th>
            <th>Available</th>
            {(data.allocated || data.delivered) && (
              <th>{data.delivered ? "Delivered" : "Allocated"}</th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.lines.map((line) => (
            <tr key={line.sku}>
              <th scope="row">{line.name}</th>
              <td data-label="Required">{line.required}</td>
              <td data-label="Available">{line.available}</td>
              {(data.allocated || data.delivered) && (
                <td data-label={data.delivered ? "Delivered" : "Allocated"}>
                  {line.reserved + line.delivered}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {data.shortages.length > 0 && (
        <div id={warningId} className={s.alert}>
          <b>Insufficient inventory.</b> Allocation cannot proceed.{" "}
          {data.shortages.map((l) => (
            <p key={l.sku}>
              {l.short} additional {l.unit}
              {l.short !== 1 ? "s" : ""} required.
            </p>
          ))}
          {data.shortages.some((l) => l.required > l.stock)
            ? "Reset to revise the accepted quantities."
            : "Try the normal stock scenario."}
        </div>
      )}
    </>
  );
}
function Operations({ state, data, send }: Props) {
  return (
    <>
      <small>Operations / Order management</small>
      <h3>Orders &amp; fulfilment.</h3>
      {!data.ordered ? (
        <div className={s.empty}>
          <b>Awaiting a confirmed sales order.</b>
          <p>
            Prepare and accept the quotation in Sales before confirming the
            sample order.
          </p>
          <button
            className={s.primary}
            onClick={() => send({ type: "module", value: "Sales" })}
          >
            Continue to Sales
          </button>
        </div>
      ) : (
        <>
          <div className={s.row}>
            <div>
              <b>Sales order {refs[3]}</b>
              <p>{account.name}</p>
            </div>
            <b>{data.status}</b>
          </div>
          <div className={s.row}>
            Sample inventory scenario
            <div className={s.switch}>
              {["Normal stock", "Stock shortage"].map((label, i) => (
                <button
                  key={label}
                  disabled={state.phase !== "confirmed"}
                  aria-pressed={state.limited === !!i}
                  onClick={() => send({ type: "stock", value: !!i })}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Stock data={data} warningId="stock-warning" />
          <div className={s.row}>
            {refs[4]} · {data.fulfilment}
          </div>
          {state.phase === "confirmed" ? (
            <button
              className={s.primary}
              aria-describedby={
                data.shortages.length ? "stock-warning" : undefined
              }
              disabled={!!data.shortages.length}
              data-demo-action="crm" onClick={() => send({ type: "allocate" })}
            >
              Allocate sample inventory
            </button>
          ) : (
            <>
              <p>
                Scenario locked after allocation.{" "}
                {data.delivered
                  ? "Delivered items are no longer reserved."
                  : "Allocated quantities are reserved for this order."}
              </p>
              {data.allocated && (
                <button
                  className={s.primary}
                  onClick={(event) => {
                    if (event.detail < 2) send({ type: "deliver" });
                  }}
                >
                  Mark sample delivery complete
                </button>
              )}
            </>
          )}
          <button
            className={s.text}
            onClick={() =>
              send({ type: "module", value: "Customers", view: "Activity" })
            }
          >
            View customer activity <ArrowUpRight size={16} />
          </button>
        </>
      )}
    </>
  );
}
const relationships = [
  [
    "Customer account",
    "Customer management",
    "The customer account provides the shared relationship reference.",
  ],
  [
    "Sales opportunity",
    "Sales",
    "The opportunity is associated with the customer and their requirements.",
  ],
  [
    "Quotation",
    "Sales",
    "Product quantities and prices form the proposed commercial terms.",
  ],
  [
    "Sales order",
    "Operations",
    "Accepted commercial requirements become a confirmed operational record.",
  ],
  [
    "Fulfilment",
    "Inventory & delivery",
    "Fulfilment status is associated with the original order and customer.",
  ],
];
function Integration({ state, data, send }: Props) {
  const statuses = [
    account.name,
    data.stage,
    data.quote + " · " + money(data.value),
    data.ordered ? data.status : "Not created",
    data.fulfilment,
  ];
  const r = state.record;
  return (
    <>
      <small>Integration / Related business records</small>
      <h3>Connected information.</h3>
      <p>Follow the relationship between records across the business.</p>
      <div className={s.records}>
        <div>
          {([0, 1, 2, 3, 4] as const).map((i) => (
            <button
              key={i}
              aria-pressed={r === i}
              onClick={() => send({ type: "record", value: i })}
            >
              <b>{relationships[i][0]}</b> {refs[i]}
              <span>{statuses[i]}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <small>{refs[r]}</small>
          <h4>{relationships[r][0]}</h4>
          <b>{statuses[r]}</b>
          <p>
            Responsible function
            <br />
            <b>{relationships[r][1]}</b>
          </p>
          <p>{relationships[r][2]}</p>
        </div>
      </div>
      <p>
        This demonstration uses shared local data to illustrate how records can
        be connected across applications.
      </p>
    </>
  );
}
const perspectives = [
  [
    7414023,
    "Two colleagues discussing a printed proposal",
    "Customer workspace",
    "What needs my attention?",
    "Know where every opportunity stands.",
    "Customer context, commercial progress and the next activity in one organized view.",
  ],
  [
    4481257,
    "Warehouse colleagues checking stock between racks",
    "Fulfilment workspace",
    "What needs to be delivered?",
    "Work with the right information.",
    "Confirmed requirements, inventory availability and fulfilment responsibilities.",
  ],
  [
    5273643,
    "Business colleagues reviewing paperwork together",
    "Business overview",
    "What is happening across the business?",
    "See the bigger picture.",
    "Understand commercial activity and operational progress using connected business information.",
  ],
] as const;
function Perspectives({ state, data, send }: Props) {
  const [image, alt, label, question, outcome, copy] =
    perspectives[roles.indexOf(state.role)];
  return (
    <section className={s.paper}>
      <Container>
        <p className={s.label}>Business, connected</p>
        <h2>The same business. Different perspectives.</h2>
        <p>
          One connected business. Relevant information for different
          responsibilities.
        </p>
        <div className={s.roles}>
          {roles.map((value) => (
            <button
              key={value}
              aria-pressed={value === state.role}
              onClick={() => send({ type: "role", value })}
            >
              {value}
            </button>
          ))}
        </div>
        <div className={s.pair}>
          <div className={s.rolePic}>
            <Image
              alt={alt}
              fill
              sizes="(max-width:850px) 100vw, 40vw"
              src={"/images/solutions/crm/" + image + ".webp"}
            />
          </div>
          <div className={s.report} aria-live="polite">
            <small>
              {state.role} / {label}
            </small>
            <h3>{question}</h3>
            {state.role === "Sales" ? (
              <>
                <div className={s.row}>
                  <div>
                    <b>{data.next}</b>
                    <p>{account.name}</p>
                  </div>
                  {state.scheduled ? "Scheduled" : "Needs scheduling"}
                </div>
                <div className={s.row}>
                  <div>
                    <b>Office furnishing opportunity</b>
                    <p>{data.stage}</p>
                  </div>
                  {money(data.value)}
                </div>
                <div className={s.row}>
                  <div>
                    <b>Customer relationship</b>
                    <p>{data.requirements}</p>
                    <p>
                      {state.events.length} activities ·{" "}
                      {refs.slice(0, data.ordered ? 5 : 3).join(" / ")}
                    </p>
                  </div>
                </div>
              </>
            ) : state.role === "Operations" ? (
              <>
                <b>{account.name}</b>
                <p>
                  {data.ordered
                    ? refs[3] + " · "
                    : "Provisional requirements · "}
                  {data.status}
                </p>
                <Stock data={data} />
                {data.ordered && (
                  <p>
                    {refs[4]} · {data.fulfilment}
                  </p>
                )}
              </>
            ) : (
              <>
                <Facts
                  rows={[
                    ["Open pipeline", money(data.pipeline)],
                    ["Confirmed order value", money(data.confirmed)],
                    ["Open opportunities", String(data.open.length)],
                    ["Orders awaiting delivery", String(data.awaiting)],
                  ]}
                />
                {data.open.map((item) => (
                  <div key={item.name} className={s.bar}>
                    <div>
                      {item.name}
                      <b>{money(item.value)}</b>
                    </div>
                    <span
                      style={{
                        width: (item.value / data.pipeline) * 100 + "%",
                      }}
                    />
                  </div>
                ))}
                <p>
                  Pipeline and confirmed order values are not realized revenue.
                </p>
              </>
            )}
          </div>
        </div>
        <div className={s.outcome}>
          <h3>{outcome}</h3>
          <p>{copy}</p>
        </div>
        <p className={s.note}>
          Illustrative role-based views. Information updates with your actions
          in the exhibition above. Two additional fictional opportunities
          provide reporting context.
        </p>
      </Container>
    </section>
  );
}
export function Workspace() {
  const [state, dispatch] = useReducer(reduce, initial);
  const panel = useRef<HTMLDivElement>(null);
  const index = modules.indexOf(state.module);
  const Active = [Customer, Sales, Operations, Integration][index];
  const data = derive(state);
  function send(action: Action) {
    dispatch(action);
    if (
      (action.type === "module" && action.value !== state.module) ||
      action.type === "reset"
    ) {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }
  const props = { state, data, send };
  return (
    <>
      <section id="capabilities">
        <Container>
          <p className={s.label}>Our capabilities</p>
          <h2>Systems built around your business.</h2>
          <p>Explore four capabilities through one connected business.</p>
          <div className={s.layout}>
            <div className={s.menu}>
              {capabilities.map(([title], i) => (
                <button
                  key={title}
                  aria-pressed={i === index}
                  onClick={() => send({ type: "module", value: modules[i] })}
                >
                  <small>0{i + 1}</small>
                  {title}
                  <ArrowRight size={20} />
                </button>
              ))}
            </div>
            <div
              className={s.app}
              ref={panel}
              tabIndex={-1}
              aria-label={state.module + " workspace"}
              role="group"
            >
              <div className={s.brand}>
                <span>A.</span>
                <div>
                  <b>Alderwick &amp; Row</b>
                  <p>Workplace furniture &amp; solutions</p>
                </div>
                <div>
                  Business workspace <b>Demo</b>
                </div>
                <button onClick={() => send({ type: "reset" })}>
                  <RotateCcw size={15} /> Reset
                </button>
              </div>
              <div className={s.tabs}>
                {modules.map((value) => (
                  <button
                    key={value}
                    aria-pressed={state.module === value}
                    onClick={() => dispatch({ type: "module", value })}
                  >
                    {value}
                  </button>
                ))}
              </div>
              <div className={s.body}>
                <Active {...props} />
              </div>
              <div className="sr-only" role="status">
                {state.module} · {state.view} · {data.stage} ·{" "}
                {money(data.value)} · {data.requirements} · {data.status} ·{" "}
                {state.limited ? "Stock shortage" : "Normal stock"} ·{" "}
                {data.shortages
                  .map((l) => l.short + " " + l.unit + " short")
                  .join(", ")}{" "}
                · {state.events.at(-1)}
              </div>
            </div>
            <div>
              {capabilities.map(([title, outcome, services], i) => (
                <div key={title} hidden={i !== index}>
                  <h3>{outcome}</h3>
                  <p>{services}</p>
                </div>
              ))}
              <p className={s.note}>
                Alderwick &amp; Row is a fictional workplace furniture supplier.
                This is not a client project.
              </p>
            </div>
          </div>
          <p className={s.note}>
            Interactive simulation. No actual customer records, orders,
            inventory changes or commercial transactions.
          </p>
        </Container>
      </section>
      <Perspectives {...props} />
    </>
  );
}
