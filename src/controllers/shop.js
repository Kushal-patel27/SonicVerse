import { products } from "../models/catalog.js";
export const money = (n) => "₹" + n.toLocaleString("en-IN");
export const categories = [
  "Guitars",
  "Keyboards",
  "Studio gear",
  "Drums",
  "Amps",
  "Orchestral",
];
export const collection = (c) => "/shop?category=" + encodeURIComponent(c);
export function filterProducts(params) {
  const q = (params.get("q") || "").trim().toLowerCase(),
    category = params.get("category"),
    max = Number(params.get("max"));
  const items = products.filter(
    (p) =>
      (!category || category === p.category) &&
      (!max || p.price < max) &&
      [p.name, p.spec, p.category].join(" ").toLowerCase().includes(q),
  );
  const direction = Number(params.get("sort"));
  return direction
    ? items.sort((a, b) => direction * (a.price - b.price))
    : items;
}
export function lines(cart) {
  return products
    .filter((p) => cart[p.id] > 0)
    .map((p) => ({ ...p, qty: cart[p.id] }));
}
export const total = (cart) =>
  lines(cart).reduce((sum, p) => sum + p.price * p.qty, 0);
export function update(state, action) {
  const { id, ids, type } = action;
  const cart = { ...state.cart };
  switch (type) {
    case "add":
      for (const key of ids) cart[key] = (cart[key] || 0) + 1;
      return { ...state, cart };
    case "minus":
      cart[id] = Math.max(0, (cart[id] || 0) - 1);
      return { ...state, cart };
    case "remove":
      delete cart[id];
      return { ...state, cart };
    case "like":
      return {
        ...state,
        likes: state.likes.includes(id)
          ? state.likes.filter((k) => k !== id)
          : [...state.likes, id],
      };
    case "order":
      if (!total(cart)) return state;
      return {
        ...state,
        orders: [
          {
            date: action.date,
            cart,
            amount: total(cart),
            delivery: action.delivery,
          },
          ...state.orders,
        ],
        cart: {},
      };
    default:
      return state;
  }
}
