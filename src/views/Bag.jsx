import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Minus, Plus, Trash2, CheckCircle } from "lucide-react";
import { money, lines, total } from "../controllers/shop.js";
import { useShop } from "../controllers/useStore.jsx";
function Items({ cart, editable }) {
  const { add, dispatch } = useShop();
  return lines(cart).map((p) => (
    <div className="line" key={p.id}>
      <Link to={"/product/" + p.id}>
        <img src={p.image} alt={p.name} />
      </Link>
      <div>
        <Link to={"/product/" + p.id}>{p.name}</Link>
        {editable ? (
          <div className="qty">
            <button
              aria-label={"Decrease " + p.name}
              onClick={() => dispatch({ type: "minus", id: p.id })}
            >
              <Minus />
            </button>
            {p.qty}
            <button
              aria-label={"Increase " + p.name}
              onClick={() => add([p.id], false)}
            >
              <Plus />
            </button>
            <button
              aria-label={"Remove " + p.name}
              onClick={() => dispatch({ type: "remove", id: p.id })}
            >
              <Trash2 />
            </button>
          </div>
        ) : (
          <p>
            {p.qty} × {money(p.price)}
          </p>
        )}
      </div>
      <strong>{money(p.qty * p.price)}</strong>
    </div>
  ));
}
function Empty() {
  return (
    <section className="empty">
      <h2>Your cart is empty</h2>
      <Link to="/shop">Explore the store →</Link>
    </section>
  );
}
function Summary({ checkout = false }) {
  const { cart } = useShop();
  return (
    <aside>
      <h3>Order summary</h3>
      {checkout && <Items cart={cart} />}
      <p className="row">
        Subtotal <span>{money(total(cart))}</span>
      </p>
      <p className="row">
        Demo delivery <span>Free</span>
      </p>
      <h3 className="row">
        Total <span>{money(total(cart))}</span>
      </h3>
      {checkout ? (
        <Link to="/cart">Edit cart →</Link>
      ) : (
        <Link className="pill" to="/checkout">
          Checkout →
        </Link>
      )}
      <p>Demo store · No payment or shipment</p>
    </aside>
  );
}
export function Cart() {
  const { cart } = useShop();
  if (!total(cart)) return <Empty />;
  return (
    <section>
      <small>01 / Review items</small>
      <h2>Shopping cart</h2>
      <div className="split">
        <div>
          <Items cart={cart} editable />
          <Link to="/shop">← Continue shopping</Link>
        </div>
        <Summary />
      </div>
    </section>
  );
}
export function Checkout() {
  const { cart, dispatch } = useShop(),
    navigate = useNavigate();
  const [delivery, setDelivery] = useState("Standard delivery");
  if (!total(cart)) return <Empty />;
  function finish(e) {
    e.preventDefault();
    dispatch({ type: "order", date: Date.now(), delivery });
    navigate("/orders", { replace: true, state: { placed: true } });
  }
  return (
    <section>
      <small>02 / Demo order</small>
      <h2>Checkout</h2>
      <div className="split">
        <form
          id="deliveryForm"
          className="checkout"
          autoComplete="off"
          onSubmit={finish}
        >
          <h3>Delivery details</h3>
          <p>
            Use sample information. These details are never sent or saved by the
            store.
          </p>
          <label>
            Full name
            <input required pattern=".*\S.*" placeholder="Alex Patel" />
          </label>
          <label>
            Email
            <input type="email" required placeholder="alex@example.com" />
          </label>
          <label>
            Street address
            <input required pattern=".*\S.*" placeholder="12 Music Lane" />
          </label>
          <label>
            City
            <input required pattern=".*\S.*" placeholder="Mumbai" />
          </label>
          <label>
            PIN code
            <input
              required
              inputMode="numeric"
              pattern="[1-9][0-9]{5}"
              placeholder="400001"
            />
          </label>
          <label>
            Delivery method
            <select
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
            >
              <option>Standard delivery</option>
              <option>Store pickup</option>
            </select>
          </label>
        </form>
        <Summary checkout />
        <button form="deliveryForm" className="pill placeOrder">
          Place demo order · {money(total(cart))}
        </button>
      </div>
    </section>
  );
}
export function Orders() {
  const { orders, add } = useShop(),
    { state } = useLocation();
  return (
    <section className="orders">
      <small>On this device</small>
      <h2>My orders</h2>
      {state?.placed && orders.length > 0 && (
        <p className="success">
          <CheckCircle /> Demo order placed. No payment was taken.
        </p>
      )}
      {!orders.length && (
        <div className="empty">
          <p>No demo orders yet.</p>
          <Link to="/shop">Browse gear →</Link>
        </div>
      )}
      {orders.map((o) => (
        <aside key={o.date}>
          <div className="row">
            <h3>SV-{o.date}</h3>
            <strong>{money(o.amount)}</strong>
          </div>
          <p>
            {new Date(o.date).toLocaleDateString("en-IN")} · {o.delivery} · Demo
          </p>
          <Items cart={o.cart} />
          <button
            className="pill dark"
            onClick={() =>
              add(lines(o.cart).flatMap((p) => Array(p.qty).fill(p.id)))
            }
          >
            Add items again
          </button>
        </aside>
      ))}
    </section>
  );
}
