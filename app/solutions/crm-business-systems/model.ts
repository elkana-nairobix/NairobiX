export const account = {
  name: "Horizon Consulting",
  location: "Nairobi",
  contact: "Alex Morgan",
  owner: "Corporate sales",
  source: "Website",
  requirement: "Furnishing a new office",
};
export const refs = [
  "ACC-1048",
  "DEAL-1042",
  "QT-1042",
  "SO-1042",
  "FUL-1042",
] as const;
export const products = [
  {
    name: "Ergonomic chair",
    unit: "chair",
    sku: "CHR-018",
    price: 18500,
    max: 30,
    stock: 24,
    limited: 6,
    image: 31236090,
  },
  {
    name: "Office desk",
    unit: "desk",
    sku: "DSK-032",
    price: 32000,
    max: 20,
    stock: 12,
    limited: 12,
    image: 10567351,
  },
] as const;
const context = [
  { name: "Sample Account B", value: 225000 },
  { name: "Sample Account C", value: 150000 },
];
export const money = (n: number) => "KSh " + n.toLocaleString("en-KE");
export const stages = [
  "Qualified",
  "Quotation prepared",
  "Quotation accepted",
  "Won",
];
export const modules = [
  "Customers",
  "Sales",
  "Operations",
  "Integration",
] as const;
export const roles = ["Sales", "Operations", "Management"] as const;
export const views = ["Overview", "Activity", "Related"] as const;

// A single phase makes contradictory combinations of sales and delivery states impossible.
type Phase =
  "draft" | "prepared" | "accepted" | "confirmed" | "allocated" | "delivered";
export type State = {
  phase: Phase;
  quantities: readonly [number, number];
  limited: boolean;
  scheduled: boolean;
  module: (typeof modules)[number];
  view: (typeof views)[number];
  role: (typeof roles)[number];
  record: 0 | 1 | 2 | 3 | 4;
  events: readonly string[];
};
export const initial: State = {
  phase: "draft",
  quantities: [10, 5],
  limited: false,
  scheduled: false,
  module: "Customers",
  view: "Overview",
  role: "Sales",
  record: 0,
  events: [
    "Website enquiry received",
    "Account and opportunity created",
    "Requirements qualified",
  ],
};
export type Action =
  | { type: "module"; value: State["module"]; view?: State["view"] }
  | { type: "role"; value: State["role"] }
  | { type: "record"; value: State["record"] }
  | { type: "quantity"; index: 0 | 1; value: number }
  | { type: "stock" | "schedule"; value: boolean }
  | {
      type: "prepare" | "accept" | "confirm" | "allocate" | "deliver" | "reset";
    };

export function derive(state: State) {
  const { phase, quantities, limited } = state;
  const delivered = phase === "delivered";
  const allocated = phase === "allocated";
  const ordered = allocated || delivered || phase === "confirmed";
  const locked = ordered || phase === "accepted";
  const stageIndex = ordered ? 3 : locked ? 2 : phase === "prepared" ? 1 : 0;
  const lines = products.map((product, index) => {
    const required = quantities[index];
    const stock = limited ? product.limited : product.stock;
    const available = stock - (allocated || delivered ? required : 0);
    return {
      ...product,
      required,
      total: required * product.price,
      available,
      short: Math.max(0, required - stock),
      reserved: allocated ? required : 0,
      delivered: delivered ? required : 0,
    };
  });
  const shortages = lines.filter((line) => line.short > 0);
  const value = lines.reduce((n, line) => n + line.total, 0);
  const open = ordered ? context : [{ name: account.name, value }, ...context];
  return {
    ordered,
    locked,
    allocated,
    delivered,
    stageIndex,
    stage: stages[stageIndex],
    quote: locked ? "Accepted" : phase === "prepared" ? "Prepared" : "Draft",
    status: delivered
      ? "Delivered"
      : allocated
        ? "Stock allocated"
        : ordered
          ? "Order confirmed"
          : "Awaiting a confirmed sales order",
    fulfilment: delivered
      ? "Delivery completed"
      : allocated
        ? "Stock allocated"
        : ordered
          ? "Awaiting allocation"
          : "Not created",
    next: delivered ? "Post-delivery customer review" : "Customer follow-up",
    lines,
    shortages,
    value,
    open,
    pipeline: open.reduce((n, item) => n + item.value, 0),
    confirmed: ordered ? value : 0,
    awaiting: ordered && !delivered ? 1 : 0,
    requirements: lines
      .map((l) => l.required + " " + l.unit + (l.required === 1 ? "" : "s"))
      .join(" · "),
  };
}
export function reduce(state: State, action: Action): State {
  const log = (message: string, change: Partial<State>): State => ({
    ...state,
    ...change,
    events: [...state.events, message],
  });
  switch (action.type) {
    case "reset":
      return initial;
    case "module":
      return {
        ...state,
        module: action.value,
        view: action.view ?? state.view,
      };
    case "role":
      return { ...state, role: action.value };
    case "record":
      return { ...state, record: action.value };
    case "schedule":
      return state.scheduled === action.value
        ? state
        : log(derive(state).next + (action.value ? " scheduled" : " removed"), {
            scheduled: action.value,
          });
    case "quantity": {
      const { index, value } = action;
      if (
        derive(state).locked ||
        !Number.isInteger(value) ||
        value < 1 ||
        value > products[index].max ||
        value === state.quantities[index]
      )
        return state;
      const quantities: [number, number] = [...state.quantities];
      quantities[index] = value;
      return state.phase === "prepared"
        ? log("Requirements revised · Quotation returned to draft", {
            phase: "draft",
            quantities,
          })
        : { ...state, quantities };
    }
    case "prepare":
      return state.phase === "draft"
        ? log("Quotation prepared", { phase: "prepared" })
        : state;
    case "accept":
      return state.phase === "prepared"
        ? log("Sample quotation accepted", { phase: "accepted" })
        : state;
    case "confirm":
      return state.phase === "accepted"
        ? log("Opportunity won and order confirmed", { phase: "confirmed" })
        : state;
    case "stock":
      return state.phase === "confirmed"
        ? { ...state, limited: action.value }
        : state;
    case "allocate":
      return state.phase === "confirmed" && !derive(state).shortages.length
        ? log("Stock allocated", { phase: "allocated" })
        : state;
    case "deliver":
      return state.phase === "allocated"
        ? log("Delivery completed", { phase: "delivered", scheduled: false })
        : state;
  }
}
