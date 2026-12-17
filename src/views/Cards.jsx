import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { money } from "../controllers/shop.js";
import { useShop } from "../controllers/useStore.jsx";
export function Save({ id, name }) {
  const { likes, dispatch } = useShop();
  return (
    <button
      className="round heart"
      aria-pressed={likes.includes(id)}
      aria-label={"Save " + name}
      onClick={() => dispatch({ type: "like", id })}
    >
      <Heart />
    </button>
  );
}
export function Grid({ items }) {
  const { add } = useShop();
  if (!items.length)
    return (
      <div className="empty">
        <h3>No gear here yet</h3>
        <Link to="/shop">Browse all products →</Link>
      </div>
    );
  return (
    <div className="grid">
      {items.map((p) => (
        <article key={p.id}>
          <Link to={"/product/" + p.id}>
            <div className="photo">
              <img loading="lazy" src={p.image} alt="" />
            </div>
            <small>{p.category}</small>
            <h3>{p.name}</h3>
            <span className="feature">{p.spec.split(" \u00b7 ")[0]}</span>
          </Link>
          <Save {...p} />
          <div className="row">
            <strong>{money(p.price)}</strong>
            <button className="buy" onClick={() => add([p.id])}>
              <ShoppingBag /> Add to cart
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
