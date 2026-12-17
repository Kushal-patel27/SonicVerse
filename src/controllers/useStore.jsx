import React, {
  useReducer,
  useEffect,
  useState,
  createContext,
  useContext,
} from "react";
import { update } from "./shop.js";
const Context = createContext(null);
export const useShop = () => useContext(Context);
function load() {
  try {
    const data = JSON.parse(localStorage.getItem("sonicverse.v1"));
    return (
      data || {
        cart: { ...JSON.parse(localStorage.svCart || "[]") },
        likes: JSON.parse(localStorage.svLikes || "[]"),
        orders: [],
      }
    );
  } catch {
    return { cart: {}, likes: [], orders: [] };
  }
}
export function Store({ children }) {
  const [state, dispatch] = useReducer(update, null, load);
  const [toast, setToast] = useState(null);
  useEffect(() => {
    try {
      localStorage.setItem("sonicverse.v1", JSON.stringify(state));
    } catch {
      setToast({ text: "Browser storage unavailable" });
    }
  }, [state]);
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3200);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  function add(ids, notify = true) {
    dispatch({ type: "add", ids });
    setToast(
      notify
        ? {
            text: ids.length === 1 ? "Added to cart" : "Set added to cart",
            cart: true,
          }
        : null,
    );
  }
  return (
    <Context.Provider value={{ ...state, dispatch, add, toast, setToast }}>
      {children}
    </Context.Provider>
  );
}
