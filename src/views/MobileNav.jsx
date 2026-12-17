import React, { useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  House,
  LayoutGrid,
  Heart,
  ShoppingBag,
  Package,
  Menu,
  X,
  ChevronRight,
  Layers,
  BookOpen,
  Headphones,
} from "lucide-react";
import { categories, collection, lines } from "../controllers/shop.js";
import { useShop } from "../controllers/useStore.jsx";
import { products } from "../models/catalog.js";

export function MobileMenu() {
  const dialog = useRef(null);
  const location = useLocation();
  useEffect(() => {
    if (dialog.current.open) dialog.current.close();
  }, [location]);
  return (
    <>
      <button
        className="menuTrigger"
        aria-label="Open store menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        <Menu />
      </button>
      <dialog
        className="mobileDrawer"
        aria-label="Store menu"
        ref={dialog}
        onClick={(e) => {
          if (e.target.closest("a") || e.target === dialog.current)
            dialog.current.close();
        }}
      >
        <div>
          <div className="row">
            <h2>Explore</h2>
            <button
              aria-label="Close menu"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
          </div>
          <Link to="/shop">
            Shop all gear <ChevronRight />
          </Link>
          {categories.map((c) => (
            <Link key={c} to={collection(c)}>
              <img src={products.find((p) => p.category === c).image} alt="" />
              {c}
              <ChevronRight />
            </Link>
          ))}
          <hr />
          <Link to="/bundles">
            <Layers /> Gear bundles
          </Link>
          <Link to="/guide">
            <BookOpen /> Buying guide
          </Link>
          <Link to="/help">
            <Headphones /> Help centre
          </Link>
        </div>
      </dialog>
    </>
  );
}
export function MobileTabs() {
  const { pathname } = useLocation();
  const { cart, likes } = useShop();
  const tabs = [
    ["/", "Home", House],
    ["/shop", "Shop", LayoutGrid],
    ["/wishlist", "Saved", Heart, likes.length],
    [
      "/cart",
      "Cart",
      ShoppingBag,
      lines(cart).reduce((sum, p) => sum + p.qty, 0),
    ],
    ["/orders", "Orders", Package],
  ];
  return (
    <nav className="mobileTabs" aria-label="Quick navigation">
      {tabs.map(([to, label, Icon, count]) => {
        const selected =
          to === pathname ||
          (to === "/shop" &&
            (/^\/product\//.test(pathname) || pathname === "/bundles")) ||
          (to === "/cart" && pathname === "/checkout");
        return (
          <Link key={to} to={to} aria-current={selected ? "page" : undefined}>
            <Icon />
            {label}
            {count > 0 && <b>{count}</b>}
          </Link>
        );
      })}
    </nav>
  );
}
