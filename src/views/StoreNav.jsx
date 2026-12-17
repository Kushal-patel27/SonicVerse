import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutGrid,
  ChevronDown,
  Guitar,
  Piano,
  Headphones,
  Drum,
  Speaker,
  Music2,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { categories, collection } from "../controllers/shop.js";
import { products } from "../models/catalog.js";
import "./StoreNav.css";

const icons = [Guitar, Piano, Headphones, Drum, Speaker, Music2];
export default function StoreNav() {
  const [open, setOpen] = useState(false);
  const panel = useRef(null),
    trigger = useRef(null);
  const { pathname, search } = useLocation();
  const active =
    pathname === "/shop"
      ? new URLSearchParams(search).get("category")
      : products.find((p) => pathname === "/product/" + p.id)?.category;
  useEffect(() => {
    setOpen(false);
  }, [pathname, search]);
  useEffect(() => {
    if (!open) return;
    function outside(e) {
      if (!panel.current?.contains(e.target)) setOpen(false);
    }
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <nav className="storeNav" aria-label="Shop navigation">
      <div ref={panel}>
        <button
          className="departments"
          ref={trigger}
          aria-expanded={open}
          aria-controls="departments"
          onClick={() => setOpen(!open)}
        >
          <LayoutGrid />
          Categories
          <ChevronDown />
        </button>
        <div
          id="departments"
          hidden={!open}
          onClick={(e) => {
            if (e.target.closest("a")) setOpen(false);
          }}
        >
          <div className="row">
            <strong>Shop by category</strong>
            <Link to="/shop">
              View all <ArrowUpRight />
            </Link>
          </div>
          <div className="deptGrid">
            {categories.map((c) => {
              const items = products.filter((p) => p.category === c);
              return (
                <Link
                  key={c}
                  to={collection(c)}
                  aria-current={active === c ? "true" : undefined}
                >
                  <img src={items[0].image} alt="" />
                  <span>
                    {c}
                    <em>
                      {items.length}{" "}
                      {items.length === 1 ? "product" : "products"}
                    </em>
                  </span>
                </Link>
              );
            })}
          </div>
          <Link className="budgetLink" to="/shop?max=10000">
            Explore gear under ₹10,000 <ArrowUpRight />
          </Link>
        </div>
      </div>
      <Link
        to="/shop"
        aria-current={pathname === "/shop" && !active ? "page" : undefined}
      >
        Shop all
      </Link>
      {categories.map((c, i) => {
        const Icon = icons[i];
        return (
          <Link
            className="departmentLink"
            key={c}
            to={collection(c)}
            aria-current={c === active ? "true" : undefined}
          >
            <Icon />
            {c}
          </Link>
        );
      })}
      <Link
        className="bundleLink"
        to="/bundles"
        aria-current={pathname === "/bundles" ? "page" : undefined}
      >
        <Layers />
        <span>Gear </span>Bundles
      </Link>
    </nav>
  );
}
