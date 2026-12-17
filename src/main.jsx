import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  AudioLines,
  ShoppingBag,
  Heart,
  Search,
  Package,
  BookOpen,
  Headphones,
  X,
} from "lucide-react";
import { lines } from "./controllers/shop.js";
import { Store, useShop } from "./controllers/useStore.jsx";
import {
  Home,
  Shop,
  Product,
  Wishlist,
  Bundles,
  Guide,
  Help,
} from "./views/Browse.jsx";
import { Cart, Checkout, Orders } from "./views/Bag.jsx";
import "@fontsource-variable/manrope";
import "./style.css";
import StoreNav from "./views/StoreNav.jsx";

import { MobileMenu, MobileTabs } from "./views/MobileNav.jsx";
import "./mobile.css";
function Logo() {
  return (
    <Link className="logo" to="/">
      <AudioLines />
      SonicVerse
    </Link>
  );
}
function Layout() {
  const { cart, likes, toast, setToast } = useShop();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  useEffect(() => {
    setTerm(new URLSearchParams(search).get("q") || "");
  }, [search, pathname]);
  useEffect(() => {
    window.scrollTo(0, 0);
    setToast(null);
    document.title =
      "SonicVerse • " + (pathname.split("/")[1] || "Music store");
  }, [pathname]);
  useEffect(() => {
    if (pathname === "/shop") window.scrollTo(0, 0);
  }, [pathname, new URLSearchParams(search).get("category")]);
  function searchGear(e) {
    e.preventDefault();
    e.currentTarget.querySelector("input").blur();
    navigate("/shop?q=" + encodeURIComponent(term.trim()));
  }
  return (
    <>
      <div className="utility">
        <span>Musical instruments & studio equipment</span>
        <Link to="/guide">
          <BookOpen /> Buying guide
        </Link>
        <Link to="/orders">
          <Package /> My orders
        </Link>
        <Link to="/help">
          <Headphones /> Help centre
        </Link>
      </div>
      <header>
        <MobileMenu />
        <Logo />
        <Link className="mobileHelp" to="/help" aria-label="Help centre"><Headphones/></Link>
        <form role="search" onSubmit={searchGear}>
          <button aria-label="Search">
            <Search />
          </button>
          <input
            type="search"
            placeholder="Search guitars, keyboards, studio gear…"
            aria-label="Search gear"
            value={term}
            onChange={(e) => {
              setTerm(e.target.value);
              if (pathname === "/shop") {
                const params = new URLSearchParams(search);
                params.set("q", e.target.value);
                navigate("/shop?" + params, { replace: true });
              }
            }}
          />
        </form>
        <Link className="saved" to="/wishlist" aria-label="Wishlist">
          <Heart />
          <span>Wishlist</span>
          {likes.length > 0 && <b>{likes.length}</b>}
        </Link>
        <Link id="bag" to="/cart">
          <ShoppingBag />
          Cart <b id="count">{lines(cart).reduce((n, p) => n + p.qty, 0)}</b>
        </Link>
      </header>
      <StoreNav />
      <MobileTabs />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/bundles" element={<Bundles />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/help" element={<Help />} />
          <Route
            path="*"
            element={
              <section>
                <h2>Page not found</h2>
                <Link to="/">Back to home →</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer>
        <div>
          <Logo />
          <p>
            Instruments & studio gear
            <br />
            India · INR · Demo store
          </p>
        </div>
        <div>
          <strong>Explore</strong>
          <Link to="/shop">All products</Link>
          <Link to="/bundles">Gear bundles</Link>
          <Link to="/guide">Buying guide</Link>
        </div>
        <div>
          <strong>My shopping</strong>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Shopping cart</Link>
          <Link to="/orders">Order history</Link>
        </div>
        <div>
          <strong>Support</strong>
          <Link to="/help">Help centre</Link>
          <Link to="/help#delivery">Delivery & returns</Link>
          <Link to="/help#privacy">Data & privacy</Link>
        </div>
      </footer>
      {toast && (
        <div className="toast" role="status">
          {toast.text}
          {toast.cart && <Link to="/cart">View cart →</Link>}
          <button aria-label="Dismiss" onClick={() => setToast(null)}>
            <X />
          </button>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Store>
      <Layout />
      <SpeedInsights />
    </Store>
  </BrowserRouter>,
);
