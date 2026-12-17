import test from "node:test";
import assert from "node:assert/strict";
import { filterProducts, total, update } from "./shop.js";
const empty = { cart: {}, likes: [], orders: [] };
test("search, category and price filters combine", () => {
  const items = filterProducts(
    new URLSearchParams("q=guitar&category=Guitars&max=30000&sort=1"),
  );
  assert.deepEqual(
    items.map((x) => x.id),
    [4, 5],
  );
});
test("adding a set and ordering preserves quantities and clears the cart", () => {
  const state = update(empty, { type: "add", ids: [0, 10, 0] });
  assert.equal(total(state.cart), 80997);
  const after = update(state, {
    type: "order",
    date: 1,
    delivery: "Store pickup",
  });
  assert.deepEqual(after.orders[0].cart, { 0: 2, 10: 1 });
  assert.equal(total(after.cart), 0);
  assert.equal(update(after, { type: "order" }).orders.length, 1);
  assert.deepEqual(empty.cart, {});
});
test("wishlist toggles independently of cart", () => {
  const saved = update(empty, { type: "like", id: 0 });
  assert.deepEqual(saved.likes, [0]);
  assert.deepEqual(update(saved, { type: "like", id: 0 }), empty);
});
