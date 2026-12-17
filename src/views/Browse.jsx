import React, { useState, useEffect } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { ArrowRight, Layers, BookOpen, Tag } from "lucide-react";
import { products } from "../models/catalog.js";
import {
  money,
  categories,
  collection,
  filterProducts,
} from "../controllers/shop.js";
import { useShop } from "../controllers/useStore.jsx";
import { Grid, Save } from "./Cards.jsx";
const pick = (ids) => ids.map((i) => products[i]);
const campaigns = [
  [
    "The guitar collection",
    "Plug in.",
    "Play loud",
    "Electric, acoustic and bass guitars from ₹18,499.",
    "Shop guitars",
    "Guitars",
    0,
  ],
  [
    "Home recording",
    "Your room.",
    "Your studio",
    "Mics, monitors and headphones for your studio.",
    "Shop studio gear",
    "Studio gear",
    1,
  ],
  [
    "Keys & controllers",
    "Start with",
    "a melody",
    "Synths and MIDI controllers for your next track.",
    "Shop keyboards",
    "Keyboards",
    2,
  ],
  [
    "Drums & percussion",
    "Set the",
    "tempo",
    "Explore the five-piece Arc Drum Kit.",
    "Shop drums",
    "Drums",
    6,
  ],
  [
    "Guitar amps",
    "Dial in",
    "your tone",
    "Meet the Club Combo electric guitar amp.",
    "Shop amps",
    "Amps",
    10,
  ],
  [
    "Orchestral instruments",
    "Strings",
    "& winds",
    "Meet the Aria Violin and Sol Alto Saxophone.",
    "Shop orchestral",
    "Orchestral",
    11,
  ],
];
const shelves = [
  { title: "Staff picks", items: pick([0, 1, 3, 2]), to: "/shop" },
  {
    title: "Under " + money(10000),
    items: products.filter((p) => p.price < 10000),
    to: "/shop?max=10000",
  },
  {
    title: "Studio gear",
    items: products.filter((p) => p.category === "Studio gear"),
    to: collection("Studio gear"),
  },
];
export function Home() {
  const [shelf, setShelf] = useState(0);
  const start = React.useRef(null);
  const [touching, setTouching] = useState(false);
  const [index, setIndex] = useState(0);
  const [reducedMotion] = useState(
    () =>
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
  );
  const [focused, setFocused] = useState(false);
  const running = !reducedMotion && !focused && !touching;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setIndex((index + 1) % campaigns.length),
      5000,
    );
    return () => clearTimeout(timer);
  }, [index, running]);
  const [eyebrow, first, second, copy, cta, group, id] = campaigns[index];
  return (
    <>
      <div
        className={"hero slide" + index}
        role="region"
        onTouchStart={(e) => {
          start.current = e.touches.length === 1 ? e.touches[0] : null;
          setTouching(true);
        }}
        onTouchCancel={() => {
          start.current = null;
          setTouching(false);
        }}
        onTouchEnd={(e) => {
          setTouching(false);
          const origin = start.current;
          start.current = null;
          if (!origin) return;
          const dx = e.changedTouches[0].clientX - origin.clientX;
          const dy = e.changedTouches[0].clientY - origin.clientY;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
            setIndex(
              (i) =>
                (i + (dx < 0 ? 1 : -1) + campaigns.length) % campaigns.length,
            );
        }}
        aria-roledescription="carousel"
        aria-label="Featured collections"
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        {index > 0 && (
          <img key={id} className="heroArt" src={products[id].image} alt="" />
        )}
        <div className="campaign" aria-live={running ? "off" : "polite"}>
          <small key={index}>{eyebrow}</small>
          <h1>
            {first} {second}
            <span>.</span>
          </h1>
          <p>{copy}</p>
          <Link className="pill" to={collection(group)}>
            {cta} <ArrowRight />
          </Link>
          <Link className="secondary" to="/shop">
            Shop all gear
          </Link>
        </div>
        <div className="slides">
          {campaigns.map(([name], i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
      <section className="departmentsHome">
        <div className="row">
          <h2>Shop by category</h2>
          <Link to="/shop">View all →</Link>
        </div>
        <div id="categories">
          {categories.map((c, i) => (
            <Link key={c} to={collection(c)}>
              <span>
                <img alt="" src={products[[0, 2, 1, 6, 10, 11][i]].image} />
              </span>
              {c}
            </Link>
          ))}
        </div>
      </section>
      <section className="shelf">
        <div className="row">
          <h2>Gear spotlight</h2>
          <Link to={shelves[shelf].to}>View all &rarr;</Link>
        </div>
        <div className="shelfTabs" role="group" aria-label="Product selection">
          {shelves.map(({ title }, i) => (
            <button
              key={title}
              aria-pressed={shelf === i}
              onClick={() => setShelf(i)}
            >
              {title}
            </button>
          ))}
        </div>
        <Grid items={shelves[shelf].items} />
      </section>
      <section className="promos">
        {[
          [4, "Acoustic sessions", "Unplug & play", "/product/4"],
          [8, "Home recording", "Build a studio", "/bundles"],
        ].map(([i, tag, title, to]) => (
          <Link key={i} to={to}>
            <img src={products[i].image} alt="" />
            <small>{tag}</small>
            <h2>{title}</h2>Explore →
          </Link>
        ))}
      </section>
      <div className="strip">
        <Link to="/bundles">
          <Layers />
          Curated gear bundles
        </Link>
        <Link to="/shop?max=10000">
          <Tag />
          Under ₹10,000
        </Link>
        <Link to="/guide">
          <BookOpen />
          First setup guide
        </Link>
      </div>
      <section className="banner">
        <small>Buying guide</small>
        <h2>Building your first setup?</h2>
        <Link to="/guide">Get help choosing gear →</Link>
      </section>
    </>
  );
}
export function Shop() {
  const [params, set] = useSearchParams();
  const items = filterProducts(params);
  function select(key, label, options) {
    return (
      <select
        value={params.get(key) || ""}
        aria-label={label}
        onChange={(e) => {
          const next = new URLSearchParams(params);
          e.target.value ? next.set(key, e.target.value) : next.delete(key);
          set(next);
        }}
      >
        <option value="">{label}</option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    );
  }
  return (
    <section>
      <small>Store / {items.length} products</small>
      <h2>
        {params.get("q")
          ? "Results for “" + params.get("q") + "”"
          : params.get("category") || "Shop all gear"}
      </h2>
      <div className="row filters">
        {select(
          "category",
          "All categories",
          categories.map((c) => [c, c]),
        )}
        {select(
          "max",
          "Any price",
          [10000, 20000, 30000].map((n) => [n, "Under " + money(n)]),
        )}
        {select("sort", "Featured", [
          [1, "Price: low to high"],
          [-1, "Price: high to low"],
        ])}
        <Link to="/shop">Clear filters</Link>
      </div>
      <Grid items={items} />
    </section>
  );
}
export function Product() {
  const { id } = useParams(),
    p = products.find((x) => String(x.id) === id);
  const { add } = useShop(),
    navigate = useNavigate();
  if (!p)
    return (
      <section>
        <h2>Product unavailable</h2>
        <Link to="/shop">Browse gear</Link>
      </section>
    );
  const related = products
    .filter((x) => x !== p)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    );
  return (
    <>
      <section id="single">
        <article>
          <div className="photo">
            <img src={p.image} alt={p.name} />
          </div>
          <Save {...p} />
        </article>
        <div>
          <Link to={collection(p.category)}>← {p.category}</Link>
          <h2>{p.name}</h2>
          <strong className="price">{money(p.price)}</strong>
          <ul>
            {p.spec.split(" · ").map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="productActions">
            <button className="pill" onClick={() => add([p.id])}>
              Add to cart
            </button>{" "}
            <button
              className="pill dark"
              onClick={() => {
                add([p.id], false);
                navigate("/checkout");
              }}
            >
              Buy now
            </button>
          </div>
          <details>
            <summary>Choosing your setup</summary>
            <Link to="/guide">Read the buying guide →</Link>
          </details>
          <details>
            <summary>Delivery and returns</summary>
            <p>Demo checkout only. No physical items are shipped.</p>
            <Link to="/help">Learn more →</Link>
          </details>
        </div>
      </section>
      <section>
        <h2>More to explore</h2>
        <Grid items={related.slice(0, 4)} />
      </section>
    </>
  );
}
export function Wishlist() {
  const { likes } = useShop();
  return (
    <section>
      <small>Saved gear</small>
      <h2>My wishlist</h2>
      <Grid items={products.filter((p) => likes.includes(p.id))} />
    </section>
  );
}
const sets = [
  [
    "Electric essentials",
    "Pair a cherry-red guitar with a compact practice amp.",
    [0, 10],
  ],
  [
    "Vocal recording",
    "Capture vocals and monitor your takes with closed-back headphones.",
    [3, 8, 1],
  ],
  [
    "Beat production",
    "Control your music software and listen back in detail.",
    [9, 1],
  ],
];
export function Bundles() {
  const { add } = useShop();
  return (
    <section>
      <small>Shop by setup</small>
      <h2>Gear bundles</h2>
      <p>
        One click adds each piece to your cart. Adjust quantities individually
        before checkout.
      </p>
      {sets.map(([title, copy, ids]) => (
        <article className="bundle" key={title}>
          <div className="montage">
            {pick(ids).map((p) => (
              <Link key={p.id} to={"/product/" + p.id}>
                <img alt={p.name} src={p.image} />
              </Link>
            ))}
          </div>
          <div>
            <h2>{title}</h2>
            <p>{copy}</p>
            {pick(ids).map((p) => (
              <Link className="itemLink" key={p.id} to={"/product/" + p.id}>
                {p.name} ↗
              </Link>
            ))}
            <button className="pill" onClick={() => add(ids)}>
              Add set · {money(pick(ids).reduce((n, p) => n + p.price, 0))}
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
export function Guide() {
  return (
    <section>
      <small>Buying guide</small>
      <h2>Build your first setup</h2>
      {[
        [
          4,
          "Playing unplugged",
          "A steel-string acoustic works for strumming and songwriting without an amplifier. Try a smaller body if a dreadnought feels uncomfortable.",
        ],
        [
          0,
          "Going electric",
          "Pair a guitar with a practice amp and a quarter-inch cable. For quiet practice, check for a headphone output.",
        ],
        [
          3,
          "Recording vocals",
          "Start with a microphone, stand and XLR cable. Check the power requirements against your interface. Closed-back headphones help keep playback out of your recording.",
        ],
        [
          9,
          "Making beats",
          "A MIDI controller plays instruments in music software. Pick a standalone synth if you want to make sounds without a computer.",
        ],
      ].map(([id, name, text]) => (
        <article className="story" key={id}>
          <img src={products[id].image} alt="" />
          <div>
            <h3>{name}</h3>
            <p>{text}</p>
            <Link to={"/product/" + id}>Explore {products[id].name} →</Link>
          </div>
        </article>
      ))}
    </section>
  );
}
export function Help() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <section className="help">
      <small>Store support</small>
      <h2>Help centre</h2>
      {[
        [
          "orders",
          "Where can I find my orders?",
          "Open My orders on the same browser and device to review completed demo orders.",
        ],
        [
          "delivery",
          "How do delivery and returns work?",
          "This is a demonstration store. Delivery choices illustrate checkout only. No packages are shipped, so no return or refund is required.",
        ],
        [
          "payment",
          "Will I be charged?",
          "No. Prices are examples in Indian rupees. Checkout does not collect card information or process a payment.",
        ],
        [
          "privacy",
          "What information is saved?",
          "Your browser stores cart items, saved gear and demo order history locally. Delivery details are discarded after checkout. Clearing site data removes your history.",
        ],
      ].map(([id, title, copy]) => (
        <details key={id} id={id} open={hash === "#" + id}>
          <summary>{title}</summary>
          <p>{copy}</p>
        </details>
      ))}
      <Link to="/orders">View orders →</Link>
    </section>
  );
}
