export const products = [
  { name: "Oak lounge chair", category: "Furniture", price: 28500, image: "chair" },
  { name: "Ceramic table lamp", category: "Lighting", price: 8900, image: "lamp" },
  { name: "Everyday ceramic vase", category: "Accessories", price: 3200, image: "vase" },
];

export type Product = typeof products[number];
export type Bag = Record<string, number>;

export const money = (amount: number) => "KSh " + amount.toLocaleString("en-US");

export function adjust(bag: Bag, product: Product, change: number): Bag {
  const next = { ...bag };
  const quantity = (next[product.image] ?? 0) + change;
  if (quantity > 0) next[product.image] = quantity;
  else delete next[product.image];
  return next;
}

export function totals(bag: Bag) {
  let count = 0;
  let subtotal = 0;
  for (const product of products) {
    const quantity = bag[product.image] ?? 0;
    count += quantity;
    subtotal += quantity * product.price;
  }
  return { count, subtotal };
}
