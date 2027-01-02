export const customer = "Sample Retail Company";
export const money = (amount: number) =>
  "KSh " + amount.toLocaleString("en-KE");
export const items = [
  { name: "Packaging cartons", quantity: 20, price: 450 },
  { name: "Packaging tape", quantity: 10, price: 250 },
].map((item) => ({ ...item, total: item.quantity * item.price }));
export const orderTotal = items.reduce((sum, item) => sum + item.total, 0);

export function invoice(mismatch: boolean) {
  const expected = 48000;
  const amount = mismatch ? 52000 : expected;
  return {
    ref: "INV-2048",
    supplier: "Sample Packaging Supplies",
    po: "PO-1086",
    expected,
    amount,
    difference: amount - expected,
  };
}

export const initial = { stage: 0, revised: false, approved: false };
export function advance(
  state: typeof initial,
  action: "previous" | "continue" | "revise" | "approve" | "restart",
) {
  switch (action) {
    case "restart":
      return initial;
    case "previous":
      return {
        ...initial,
        stage: Math.max(0, state.stage - 1),
        revised: state.stage === 4 && state.revised,
      };
    case "continue":
      return state.stage >= 4 || (state.stage === 3 && !state.approved)
        ? state
        : { ...state, stage: state.stage + 1 };
    case "revise":
      return state.stage === 3
        ? { ...state, revised: !state.revised, approved: false }
        : state;
    case "approve":
      return state.stage === 3
        ? { ...state, approved: !state.approved }
        : state;
  }
}
